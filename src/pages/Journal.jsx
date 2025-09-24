import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaLeaf, FaCheckCircle, FaSeedling } from 'react-icons/fa';
import JournalEditor from '../components/JournalEditor';
import Sentiment from 'sentiment';
import JournalGarden from '../components/JournalGarden';

const UID_KEY = 'guest';
const STORAGE_KEY = `journals_${UID_KEY}`;
const PROMPTS = [
  'What is one thing you’re grateful for today and why?',
  'Describe a moment you felt calm recently.',
  'What small step can you take to care for yourself?',
  'Write a message of kindness to your future self.',
  'What did you learn about yourself this week?'
];
const RED_FLAGS = ['hopeless', 'helpless', 'suicide'];
const sentiment = new Sentiment();

const suggestTags = (text) => {
  const res = sentiment.analyze(text);
  const score = res.score;
  const basic = score > 1 ? 'positive' : score < -1 ? 'negative' : 'neutral';
  const tags = new Set();
  tags.add(basic);
  const lower = text.toLowerCase();
  if (lower.includes('exam') || lower.includes('study')) tags.add('exams');
  if (lower.includes('family')) tags.add('family');
  if (lower.includes('sleep')) tags.add('sleep');
  if (lower.includes('anxious') || lower.includes('anxiety')) tags.add('anxious');
  if (lower.includes('grateful') || lower.includes('gratitude')) tags.add('grateful');
  return Array.from(tags).slice(0, 3);
};

const Journal = () => {
  const [text, setText] = useState('');
  const [entries, setEntries] = useState([]);
  const [showSaved, setShowSaved] = useState(false);
  const [viewing, setViewing] = useState(null);
  const [mode, setMode] = useState('list'); // list | garden

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) setEntries(JSON.parse(raw));
  }, []);

  const saveEntries = (next) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setEntries(next);
  };

  const isFlagged = (t) => {
    const lower = t.toLowerCase();
    return RED_FLAGS.some((k) => lower.includes(k));
  };

  const saveEntry = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const tags = suggestTags(trimmed);
    const entry = {
      id: Date.now(),
      text: trimmed,
      createdAt: new Date().toISOString(),
      flagged: isFlagged(trimmed),
      tags
    };
    const next = [entry, ...entries];
    saveEntries(next);
    setText('');
    setShowSaved(true);
    setTimeout(() => setShowSaved(false), 1400);
  };

  const insertPrompt = (p) => {
    setText((prev) => (prev ? prev + '\n\n' + p : p));
  };

  const randomPrompt = useMemo(() => PROMPTS[Math.floor(Math.random() * PROMPTS.length)], []);

  return (
    <div className="min-h-screen w-full" style={{ background: '#faf7f2' }}>
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex items-center justify-between mb-6">
          <motion.h1
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-bold"
            style={{ color: '#1d3b2a' }}
          >
            Journaling Desk
          </motion.h1>
          <div className="flex items-center gap-2">
            <button onClick={() => setMode('list')} className="px-3 py-2 rounded-lg text-sm" style={{ background: mode==='list'?'#6fb18a':'white', color: mode==='list'?'white':'#6fb18a', border: '1px solid #6fb18a' }}>List</button>
            <button onClick={() => setMode('garden')} className="px-3 py-2 rounded-lg text-sm inline-flex items-center gap-2" style={{ background: mode==='garden'?'#6fb18a':'white', color: mode==='garden'?'white':'#6fb18a', border: '1px solid #6fb18a' }}><FaSeedling /> Garden</button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div initial={{ x: -12, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.5 }}>
            <div className="rounded-3xl p-4 md:p-6 shadow-sm" style={{ background: 'white', boxShadow: '0 10px 30px rgba(0,0,0,0.06)' }}>
              <JournalEditor
                value={text}
                onChange={setText}
                placeholder={randomPrompt}
              />
              <div className="mt-3 flex gap-3">
                <button
                  onClick={saveEntry}
                  className="px-5 py-2 rounded-xl font-semibold"
                  style={{ background: '#c86d3b', color: 'white' }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = '#b85f2f')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = '#c86d3b')}
                >
                  Save Entry
                </button>
              </div>
            </div>

            <AnimatePresence>
              {showSaved && (
                <motion.div
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 10, opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="mt-3 inline-flex items-center gap-2 px-3 py-2 rounded-xl"
                  style={{ background: '#e8f6ee', color: '#2f6b4a' }}
                >
                  <FaCheckCircle /> Saved!
                </motion.div>
              )}
            </AnimatePresence>

            {mode === 'list' && (
              <div className="mt-8">
                <div className="text-xl font-semibold mb-3" style={{ color: '#1d3b2a' }}>Recent Entries</div>
                <div className="grid md:grid-cols-1 gap-4">
                  {entries.map((e) => (
                    <motion.button
                      key={e.id}
                      layout
                      whileHover={{ y: -2 }}
                      onClick={() => setViewing(e)}
                      className="text-left rounded-xl p-4 border transition"
                      style={{ background: 'white', borderColor: '#e5e2da' }}
                    >
                      <div className="flex items-center justify-between">
                        <div className="text-sm mb-1" style={{ color: '#4b5a51' }}>{new Date(e.createdAt).toLocaleString()}</div>
                        <div className="flex items-center gap-2">
                          {e.tags?.map((t) => (
                            <span key={t} className="text-xs px-2 py-1 rounded-full" style={{ background: '#f3f1ec', color: '#6b6f6d' }}>{t}</span>
                          ))}
                          {e.flagged && <span className="w-2 h-2 rounded-full" style={{ background: '#e59a64' }} />}
                        </div>
                      </div>
                      <div className="text-sm" style={{ color: '#6b6f6d' }}>{e.text.slice(0, 200)}{e.text.length > 200 ? '…' : ''}</div>
                    </motion.button>
                  ))}
                  {entries.length === 0 && (
                    <div className="text-sm" style={{ color: '#6b6f6d' }}>No entries saved yet.</div>
                  )}
                </div>
              </div>
            )}

            {mode === 'garden' && (
              <div className="mt-8">
                <JournalGarden entries={entries} />
              </div>
            )}
          </motion.div>

          <motion.div initial={{ x: 12, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.5 }} className="space-y-3">
            {PROMPTS.map((p, i) => (
              <motion.button
                key={i}
                whileHover={{ y: -2 }}
                onClick={() => insertPrompt(p)}
                className="w-full rounded-2xl p-3 border flex items-center gap-3 text-left"
                style={{ background: '#fff8f1', borderColor: '#e5e2da' }}
              >
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full" style={{ background: '#e8f6ee', color: '#2f6b4a' }}>
                  <FaLeaf size={14} />
                </span>
                <span style={{ color: '#1d3b2a' }}>{p}</span>
              </motion.button>
            ))}
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {viewing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center"
            style={{ background: 'rgba(0,0,0,0.4)' }}
            onClick={() => setViewing(null)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="max-w-2xl w=[92%] md:w-[70%] rounded-3xl p-6"
              style={{ background: 'white', boxShadow: '0 20px 60px rgba(0,0,0,0.18)' }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <div className="text-sm" style={{ color: '#4b5a51' }}>{new Date(viewing.createdAt).toLocaleString()}</div>
                {viewing.flagged && <span className="text-xs px-2 py-1 rounded-lg" style={{ background: '#fff1e6', color: '#a8551f' }}>Flagged</span>}
              </div>
              <div className="mt-2 flex gap-2 flex-wrap">
                {viewing.tags?.map((t) => (
                  <span key={t} className="text-xs px-2 py-1 rounded-full" style={{ background: '#f3f1ec', color: '#6b6f6d' }}>{t}</span>
                ))}
              </div>
              <div className="mt-4 whitespace-pre-wrap leading-7" style={{ color: '#1f2937' }}>{viewing.text}</div>

              {viewing.flagged && (
                <div className="mt-6 text-sm p-3 rounded-xl" style={{ background: '#fff1e6', color: '#a8551f' }}>
                  It sounds like things are tough right now. The Therapy Bridge is here if you need it.
                </div>
              )}

              <div className="mt-6 flex justify-end">
                <button
                  onClick={() => setViewing(null)}
                  className="px-4 py-2 rounded-xl"
                  style={{ background: '#6fb18a', color: 'white' }}
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Journal;


