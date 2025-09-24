import React, { useEffect, useMemo, useState } from 'react';

const DEFAULT_RESOURCES = [
  { id: 1, title: 'Breathing Basics', desc: 'Simple techniques to calm the mind.', url: '#', tags: ['mindfulness', 'breathing'], bullets: ['Box breathing (4-4-4-4)', 'Elongate exhales', 'Pair breath with grounding'], summary: ['Box breathing calms the nervous system quickly.', 'Longer exhales activate the parasympathetic system.', 'Pair breath with sensory grounding for stability.'], keywords: ['breath', 'breathing', 'basics'] },
  { id: 2, title: 'Mindful Journaling', desc: 'Prompts to start writing daily.', url: '#', tags: ['journaling', 'mindfulness'], bullets: ['Start small: 5 minutes', 'Use prompts to reduce friction', 'Reflect, don’t judge'], summary: ['Short sessions reduce friction and build consistency.', 'Prompts guide focus when unsure what to write.', 'Gentle reflection is more helpful than self-critique.'], keywords: ['journal', 'journaling', 'prompts'] },
  { id: 3, title: 'Stress and You', desc: 'Understanding your stress response.', url: '#', tags: ['stress', 'psychoeducation'], bullets: ['Name the stressor', 'Reduce inputs', 'Micro-breaks across the day'], summary: ['Labeling stress reduces its intensity.', 'Overwhelm drops when you reduce incoming demands.', 'Short breaks maintain energy and focus.'], keywords: ['stress', 'overwhelm', 'pressure'] },
  { id: 4, title: 'Sleep Hygiene', desc: 'Habits to improve your sleep.', url: '#', tags: ['sleep', 'health'], bullets: ['Consistent sleep window', 'Wind-down routine', 'Limit screens late'], summary: ['Consistent bed/wake times stabilize rhythms.', 'Wind-down rituals signal the brain it is time to rest.', 'Limit screens and bright light late evening.'], keywords: ['sleep', 'insomnia', 'rest'] },
  { id: 5, title: 'Self-Compassion', desc: 'Practices for kinder self-talk.', url: '#', tags: ['compassion', 'mindfulness'], bullets: ['Talk to yourself like a friend', 'Normalize struggle', 'Tiny acts of care'], summary: ['Self-kindness reduces shame and boosts motivation.', 'Suffering is part of being human—this eases isolation.', 'Small acts of care build resilience.'], keywords: ['compassion', 'self-kindness', 'kindness'] },
  { id: 6, title: 'Grounding Exercises', desc: 'Stay present with your senses.', url: '#', tags: ['grounding', 'anxiety'], bullets: ['5-4-3-2-1 senses', 'Hold a warm mug', 'Feel feet on the ground'], summary: ['Orient to the present by naming what you sense.', 'Thermal or tactile anchors quickly stabilize attention.', 'Ground through the feet to settle.'], keywords: ['grounding', 'anxiety', 'panic'] }
];

const keywordMap = [
  { keys: ['overwhelmed', 'exams', 'study', 'school', 'college'], tags: ['stress', 'mindfulness', 'grounding'] },
  { keys: ['sleep', 'insomnia', 'tired'], tags: ['sleep'] },
  { keys: ['anxiety', 'anxious', 'panic'], tags: ['grounding', 'breathing'] },
  { keys: ['sad', 'down', 'depressed'], tags: ['compassion', 'journaling'] },
];

const GEMINI_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const GEMINI_ENDPOINT = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent';

async function askGemini(prompt) {
  const res = await fetch(`${GEMINI_ENDPOINT}?key=${GEMINI_KEY}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ contents: [{ role: 'user', parts: [{ text: `You are the Sage in a mental-wellbeing app. Answer with 3-6 gentle bullet points and short intro. Keep it grounded, practical, and kind. User: ${prompt}` }]}] })
  });
  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
  return text;
}

const Library = () => {
  const [q, setQ] = useState('');
  const [resources, setResources] = useState(DEFAULT_RESOURCES);
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState([{ role: 'assistant', text: 'Hello. I am the Sage. How can I support you today?' }]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // placeholder for future fetch
  }, []);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return resources;
    return resources.filter((r) => (r.title + ' ' + r.desc + ' ' + (r.tags||[]).join(' ')).toLowerCase().includes(s));
  }, [q, resources]);

  const findSpecificResource = (text) => {
    const lower = text.toLowerCase();
    return resources.find((r) => {
      if (lower.includes(r.title.toLowerCase())) return true;
      return (r.keywords || []).some((k) => lower.includes(k));
    });
  };

  const askSageRules = (text) => {
    const lower = text.toLowerCase();
    const matchedTags = new Set();
    keywordMap.forEach(({ keys, tags }) => {
      if (keys.some((k) => lower.includes(k))) tags.forEach((t) => matchedTags.add(t));
    });
    if (matchedTags.size === 0) {
      ['mindfulness', 'stress', 'grounding'].forEach((t) => matchedTags.add(t));
    }
    const related = resources
      .map((r) => ({ r, score: r.tags?.some((t) => matchedTags.has(t)) ? 1 : 0 }))
      .filter((x) => x.score > 0)
      .slice(0, 3)
      .map((x) => x.r);

    const parts = [];
    parts.push("It sounds like you're carrying a lot. Here is some gentle guidance.");
    related.forEach((r) => {
      parts.push(`From "${r.title}":`);
      (r.bullets || []).forEach((b) => parts.push(`- ${b}`));
    });
    if (related.length === 0) parts.push('Try a few slow breaths, then explore the resources below.');
    return parts.join('\n');
  };

  const respondWithResource = (r) => {
    const answer = [
      `I consulted the archives on "${r.title}". Here is the distilled wisdom:`,
      ...(r.summary && r.summary.length ? r.summary.map((s) => `- ${s}`) : (r.bullets || []).map((b) => `- ${b}`))
    ].join('\n');
    setMessages((prev) => [...prev, { role: 'assistant', text: answer }]);
  };

  const askSage = async () => {
    const text = chatInput.trim();
    if (!text) return;
    setMessages((prev) => [...prev, { role: 'user', text }]);
    setChatInput('');
    try {
      setLoading(true);
      const specific = findSpecificResource(text);
      if (specific && (specific.summary?.length || specific.bullets?.length)) {
        respondWithResource(specific);
        setLoading(false);
        return;
      }
      let answer = '';
      if (GEMINI_KEY) answer = await askGemini(text);
      if (!answer) answer = askSageRules(text);
      setMessages((prev) => [...prev, { role: 'assistant', text: answer }]);
    } catch (e) {
      setMessages((prev) => [...prev, { role: 'assistant', text: 'I am here with you. Try a slow inhale for 4, hold 4, exhale 6. You can also explore the resources below.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full" style={{ background: 'linear-gradient(120deg, var(--amber-light), var(--white))' }}>
      <div className="max-w-6xl mx-auto px-6 py-10">
        <h1 className="text-3xl md:text-4xl font-bold mb-6" style={{ color: 'var(--primary-text)' }}>Healing Library</h1>

        {/* Sage Chat */}
        <div className="rounded-2xl p-4 border-2" style={{ background: 'var(--white)', borderColor: 'var(--amber-light)' }}>
          <div className="text-lg font-semibold mb-2" style={{ color: 'var(--primary-text)' }}>Ask the Sage</div>
          <div className="max-h-64 overflow-auto rounded-xl border p-3" style={{ borderColor: 'var(--light-gray)' }}>
            {messages.map((m, i) => (
              <div key={i} className="mb-3">
                <div className="text-xs mb-1" style={{ color: 'var(--muted-text)' }}>{m.role === 'assistant' ? 'Sage' : 'You'}</div>
                <pre className="whitespace-pre-wrap text-sm" style={{ color: 'var(--secondary-text)' }}>{m.text}</pre>
              </div>
            ))}
            {loading && <div className="text-sm" style={{ color: 'var(--muted-text)' }}>Sage is thinking…</div>}
          </div>
          <div className="mt-3 flex gap-2">
            <input value={chatInput} onChange={(e) => setChatInput(e.target.value)} className="flex-1 px-3 py-2 rounded-lg border" style={{ borderColor: 'var(--amber-light)' }} placeholder="e.g., Ask about Sleep Hygiene or Mindful Journaling" />
            <button onClick={askSage} className="px-4 py-2 rounded-xl font-semibold" style={{ background: 'var(--optimistic-amber)', color: 'white' }}>Ask</button>
          </div>
          {!GEMINI_KEY && (
            <div className="mt-2 text-xs" style={{ color: 'var(--muted-text)' }}>Tip: Set VITE_GEMINI_API_KEY in .env.local to enable AI answers.</div>
          )}
        </div>

        {/* Search */}
        <div className="mt-6 rounded-2xl p-4 border-2 flex items-center gap-3" style={{ background: 'var(--white)', borderColor: 'var(--amber-light)' }}>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="flex-1 px-3 py-2 rounded-lg outline-none"
            style={{ border: '2px solid var(--amber-light)', color: 'var(--primary-text)' }}
            placeholder="Search resources..."
          />
        </div>

        {/* Grid */}
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((r) => (
            <div key={r.id} className="rounded-xl overflow-hidden border shadow-sm" style={{ background: 'var(--white)' }}>
              <div className="px-4 py-2 font-semibold" style={{ background: 'var(--optimistic-amber)', color: 'var(--white)' }}>{r.title}</div>
              <div className="p-4 text-sm" style={{ color: 'var(--secondary-text)' }}>{r.desc}</div>
              <div className="px-4 pb-3 flex gap-2 flex-wrap">
                {(r.tags||[]).map((t) => (
                  <span key={t} className="text-xs px-2 py-1 rounded-full" style={{ background: 'var(--amber-light)', color: 'var(--white)' }}>{t}</span>
                ))}
              </div>
              <div className="p-4 pt-0">
                <button onClick={() => { respondWithResource(r); if (r.url && r.url !== '#') window.open(r.url, '_blank'); }} className="inline-block px-4 py-2 rounded-lg" style={{ background: 'var(--optimistic-amber)', color: 'var(--white)' }}>Open</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Library;


