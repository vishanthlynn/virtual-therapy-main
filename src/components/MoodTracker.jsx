import React from 'react';
import { motion } from 'framer-motion';

const MOODS = [
  { key: 'happy', label: 'Happy', emoji: '😊', color: '#FFD85B' },
  { key: 'calm', label: 'Calm', emoji: '😌', color: '#87CEEB' },
  { key: 'sad', label: 'Sad', emoji: '😔', color: '#A994FF' },
  { key: 'anxious', label: 'Anxious', emoji: '😰', color: '#FFA07A' },
];

const MoodTracker = ({ onSelect }) => {
  return (
    <div className="rounded-3xl p-5" style={{ background: '#ffffffcc', boxShadow: '0 10px 30px rgba(0,0,0,0.07)', backdropFilter: 'blur(6px)', border: '1px solid #eef2ef' }}>
      <div className="text-base font-semibold mb-3" style={{ color: '#1d3b2a' }}>How are you feeling?</div>
      <div className="grid grid-cols-4 gap-3">
        {MOODS.map((m) => (
          <motion.button
            key={m.key}
            whileTap={{ scale: 0.92 }}
            onClick={() => onSelect?.(m.key)}
            className="rounded-2xl py-4 text-center"
            style={{ background: '#f7fcf9', border: '1px solid #e8f1ed' }}
          >
            <div className="text-2xl" aria-hidden>{m.emoji}</div>
            <div className="text-xs mt-1" style={{ color: '#4b5a51' }}>{m.label}</div>
          </motion.button>
        ))}
      </div>
      <div className="mt-3 text-xs" style={{ color: '#6b6f6d' }}>Your selection gently influences the garden’s glow.</div>
    </div>
  );
};

export default MoodTracker;