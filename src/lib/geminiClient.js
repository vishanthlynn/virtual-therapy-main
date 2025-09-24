// Optional Gemini client for the Sanctuary Guide
// NOTE: For security, prefer calling Gemini from a backend proxy. Using it directly in the
// browser will expose your API key to users. This module reads the key from Vite env vars.

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const GEMINI_MODEL = 'gemini-1.5-flash';

export function hasGeminiKey() {
  return !!GEMINI_API_KEY;
}

export async function generateGuideCompletion({ systemPrompt, userText }) {
  // Prefer serverless proxy if available
  try {
    if (typeof window !== 'undefined') {
      const res = await fetch('/api/gemini', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ systemPrompt, userText }),
      });
      if (res.ok) {
        const data = await res.json();
        const text = data?.text || '';
        if (text) return text;
      }
    }
  } catch {}

  // Fallback to direct client-side call only if a browser key is configured
  if (!GEMINI_API_KEY) return null;
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${encodeURIComponent(GEMINI_API_KEY)}`;
  const prompt = `${systemPrompt}\n\nUser: ${userText}`.slice(0, 8000);
  const body = {
    contents: [ { role: 'user', parts: [{ text: prompt }] } ],
    generationConfig: { temperature: 0.6, topP: 0.9, topK: 40, maxOutputTokens: 300 },
  };
  try {
    const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    if (!res.ok) return null;
    const data = await res.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    return text || null;
  } catch {
    return null;
  }
}