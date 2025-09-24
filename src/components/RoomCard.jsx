import React, { useState } from 'react';
import { motion } from 'framer-motion';

// A clean, pastel gradient card with a minimalist icon, hover scale, shadow lift,
// and Shared Layout ID for page transition.
// Props: id, title, gradient (CSS string), Icon (component), onClick
const RoomCard = ({ id, title, gradient, Icon, onClick }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      layoutId={`card-${id}`}
      whileHover={{ scale: 1.05 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onClick={onClick}
      className="relative rounded-3xl cursor-pointer select-none p-6 flex flex-col items-center justify-between"
      style={{
        background: gradient,
        boxShadow: hovered ? '0 20px 60px rgba(0,0,0,0.18)' : '0 10px 30px rgba(0,0,0,0.10)',
        transition: 'box-shadow 200ms ease',
        minHeight: 220,
      }}
    >
      <div className="flex-1 w-full flex items-center justify-center">
        <motion.div
          animate={hovered ? { scale: [1, 1.06, 1] } : { scale: 1 }}
          transition={hovered ? { duration: 1.4, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.2 }}
          className="rounded-2xl bg-white/15 p-4 backdrop-blur-sm"
          style={{ boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.25)' }}
        >
          {Icon ? <Icon size={44} color="#ffffff" strokeWidth={2.25} /> : null}
        </motion.div>
      </div>
      <div className="pt-4 text-center w-full">
        <div className="text-white drop-shadow-sm font-semibold text-lg" style={{ fontFamily: 'var(--font-body)' }}>
          {title}
        </div>
      </div>
    </motion.div>
  );
};

export default RoomCard;

