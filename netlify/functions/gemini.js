// Netlify function: /.netlify/functions/gemini
// Secure proxy to Gemini so the API key stays on the server.
// Set GEMINI_API_KEY in your Netlify site environment variables.

const GEMINI_MODEL = 'gemini-1.5-flash';

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: JSON.stringify({ error: 'Method not allowed' }) };
  }
  const key = process.env.GEMINI_API_KEY;
  if (!key) {
    return { statusCode: 500, body: JSON.stringify({ error: 'Server API key not configured' }) };
  }
  try {
    const { systemPrompt, userText } = JSON.parse(event.body || '{}');
    if (!userText) {
      return { statusCode: 400, body: JSON.stringify({ error: 'Missing userText' }) };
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
      return { statusCode: 502, body: JSON.stringify({ error: 'Upstream error', details: msg.slice(0, 500) }) };
    }
    const data = await r.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    return { statusCode: 200, body: JSON.stringify({ text: text || '' }) };
  } catch (e) {
    return { statusCode: 500, body: JSON.stringify({ error: 'Server error' }) };
  }
};