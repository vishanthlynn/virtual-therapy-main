// Vercel serverless function: /api/gemini
// Secure proxy to Gemini so the API key stays on the server.
// Set process.env.GEMINI_API_KEY in your Vercel project settings.

const GEMINI_MODEL = 'gemini-1.5-flash';

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }
  const key = process.env.GEMINI_API_KEY;
  if (!key) {
    res.status(500).json({ error: 'Server API key not configured' });
    return;
  }
  try {
    const { systemPrompt, userText } = req.body || {};
    if (!userText) {
      res.status(400).json({ error: 'Missing userText' });
      return;
    }
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${encodeURIComponent(key)}`;
    const prompt = `${systemPrompt || ''}\n\nUser: ${String(userText).slice(0, 6000)}`.slice(0, 8000);
    const body = {
      contents: [
        { role: 'user', parts: [{ text: prompt }] }
      ],
      generationConfig: {
        temperature: 0.6,
        topP: 0.9,
        topK: 40,
        maxOutputTokens: 300,
      },
    };
    const r = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (!r.ok) {
      const msg = await r.text();
      res.status(502).json({ error: 'Upstream error', details: msg.slice(0, 500) });
      return;
    }
    const data = await r.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    res.status(200).json({ text: text || '' });
  } catch (e) {
    res.status(500).json({ error: 'Server error' });
  }
};