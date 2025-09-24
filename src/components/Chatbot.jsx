import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import ChatWindow from './ChatWindow';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Open welcome on first ever visit (optional)
  useEffect(() => {
    const hasSeen = localStorage.getItem('sanctuaryGuideSeen');
    if (!hasSeen) {
      // Don’t auto-open; just mark seen when opened the first time
    }
  }, []);

  // Cmd/Ctrl+K toggle
  useEffect(() => {
    const handler = (e) => {
      if ((e.metaKey || e.ctrlKey) && (e.key === 'k' || e.key === 'K')) {
        e.preventDefault();
        setIsOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  return (
    <>
      {/* Floating Action Button */}
      <motion.button
        aria-label="Open Sanctuary Guide"
        className="fixed z-50 bottom-6 right-6 rounded-full"
        style={{
          width: 64,
          height: 64,
          background: 'linear-gradient(135deg,#BDE5C8,#9ED2C6)', // pastel green tones
          boxShadow: '0 14px 36px rgba(0,0,0,0.18)',
          border: '1px solid rgba(255,255,255,0.6)'
        }}
        whileHover={{ scale: 1.1, boxShadow: '0 18px 50px rgba(0,0,0,0.24)' }}
        animate={{
          boxShadow: [
            '0 14px 36px rgba(0,0,0,0.18)',
            '0 18px 48px rgba(0,0,0,0.22)',
            '0 14px 36px rgba(0,0,0,0.18)'
          ]
        }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        onClick={() => {
          setIsOpen((v) => !v);
          if (!localStorage.getItem('sanctuaryGuideSeen')) {
            localStorage.setItem('sanctuaryGuideSeen', '1');
          }
        }}
      >
        <span style={{ fontSize: 28 }} role="img" aria-label="leaf">🌱</span>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <ChatWindow onClose={() => setIsOpen(false)} />
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;