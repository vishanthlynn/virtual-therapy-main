import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const BreathingCircle = ({ running }) => {
  const reduce = useReducedMotion();
  const sequence = reduce ? [1, 1, 1] : [0.85, 1.12, 0.85];

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: 260, height: 260 }}>
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: 'radial-gradient(circle at 50% 50%, rgba(111,177,138,0.35), rgba(111,177,138,0))'
          }}
        />
        <motion.div
          className="absolute inset-6 rounded-full"
          style={{ background: 'white', boxShadow: '0 0 0 6px rgba(95,151,122,0.3) inset, 0 10px 30px rgba(0,0,0,0.08)' }}
          animate={running ? { scale: sequence } : { scale: 1 }}
          transition={{ duration: 8, ease: 'easeInOut', repeat: running ? Infinity : 0 }}
        />
      </div>
      <div className="mt-3 text-sm" style={{ color: '#5f977a' }}>{running ? 'Breathing…' : 'Ready'}</div>
    </div>
  );
};

export default BreathingCircle;


