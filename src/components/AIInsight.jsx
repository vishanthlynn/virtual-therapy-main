import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

// Compress logs by day and determine if last 3+ consecutive days are sad/anxious
const hasConsecutiveSadAnxiousDays = (logs, minDays = 3) => {
  if (!Array.isArray(logs) || logs.length === 0) return false;
  // Sort desc by date
  const sorted = [...logs].sort((a, b) => new Date(b.date) - new Date(a.date));
  const dayMood = [];
  const seen = new Set();
  for (const log of sorted) {
    const day = new Date(log.date).toISOString().slice(0, 10);
    if (seen.has(day)) continue;
    seen.add(day);
    dayMood.push({ day, mood: log.mood });
  }
  let count = 0;
  for (let i = 0; i < dayMood.length; i++) {
    const m = (dayMood[i].mood || '').toLowerCase();
    if (m === 'sad' || m === 'anxious') count++;
    else break;
  }
  return count >= minDays;
};

const AIInsight = ({ logs = [] }) => {
  const show = useMemo(() => hasConsecutiveSadAnxiousDays(logs, 3), [logs]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.4 }}
          className="rounded-3xl p-5"
          style={{ background: '#fff7f0', border: '1px solid #f3e9e1', boxShadow: '0 10px 30px rgba(0,0,0,0.07)' }}
        >
          <div className="text-lg font-semibold mb-1" style={{ color: '#1d3b2a' }}>
            A gentle nudge
          </div>
          <div className="text-sm" style={{ color: '#4b5a51' }}>
            It seems like a tough few days. Have you considered visiting the Retreat Room for a 2-minute pause?
          </div>
          <div className="mt-3">
            <Link
              to="/retreat"
              className="inline-block px-3 py-2 rounded-lg text-sm"
              style={{ background: '#dff3ea', color: '#1d3b2a', border: '1px solid #cde7de' }}
            >
              Go to Retreat →
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AIInsight;