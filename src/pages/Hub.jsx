import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import RoomCard from '../components/RoomCard';
import { NotebookPen, Flower2, BookOpen, Flame, Handshake, Headphones } from 'lucide-react';

const cards = [
  {
    id: 'journal',
    title: 'Journal',
    path: '/journal',
    gradient: 'linear-gradient(135deg, #FFE1C6, #F9A78A)', // cream → warm peach
    Icon: NotebookPen,
  },
  {
    id: 'retreat',
    title: 'Retreat Room',
    path: '/retreat',
    gradient: 'linear-gradient(135deg, #BFEEDC, #9CC7F8)', // mint → sky blue
    Icon: Flower2,
  },
  {
    id: 'library',
    title: 'Healing Library',
    path: '/library',
    gradient: 'linear-gradient(135deg, #D8C7FF, #9D7AE5)', // soft lavender → muted plum
    Icon: BookOpen,
  },
  {
    id: 'stories',
    title: 'Story Room',
    path: '/stories',
    gradient: 'linear-gradient(135deg, #F7B0B8, #FFC39A)', // warm rose → soft orange
    Icon: Flame,
  },
  {
    id: 'therapy',
    title: 'Therapy Bridge',
    path: '/therapists',
    gradient: 'linear-gradient(135deg, #58C2B9, #92D6F9)', // teal → light blue
    Icon: Handshake,
  },
  {
    id: 'music',
    title: 'Music Room',
    path: '/music',
    gradient: 'linear-gradient(135deg, #3F2B96, #A8C0FF)', // deep indigo → soft violet/blue
    Icon: Headphones,
  },
];

const Hub = () => {
  const navigate = useNavigate();
  const [selected, setSelected] = useState(null);
  const navigatedRef = useRef(false);

  const handleOpen = (pc) => {
    setSelected(pc);
    navigatedRef.current = false;
  };

  return (
    <div className="min-h-screen w-full relative overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 animate-gradient-shift" />

      {/* Center heading */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 py-10 text-center">
        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-3xl md:text-5xl font-extrabold tracking-tight"
          style={{ color: '#0b132b', fontFamily: 'var(--font-heading)' }}
        >
          Your space for self-care and growth
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="mt-3 text-base md:text-lg"
          style={{ color: '#334155', fontFamily: 'var(--font-body)' }}
        >
          This is self-care, not clinical triage.
        </motion.p>
      </div>

      {/* Grid of room cards: two rows of three, breathable spacing */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {cards.map((pc) => (
            <RoomCard
              key={pc.id}
              id={pc.id}
              title={pc.title}
              gradient={pc.gradient}
              Icon={pc.Icon}
              onClick={() => handleOpen(pc)}
            />
          ))}
        </div>
      </div>

      {/* Expanding overlay for selected card */}
      <AnimatePresence>
        {selected && (
          <motion.div
            layoutId={`card-${selected.id}`}
            className="fixed inset-0 z-40 rounded-none"
            initial={{ borderRadius: 24, opacity: 1 }}
            animate={{ borderRadius: 0, opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
            style={{ background: selected.gradient }}
            onAnimationComplete={() => {
              if (selected && !navigatedRef.current) {
                navigatedRef.current = true;
                navigate(selected.path);
              }
            }}
          />
        )}
      </AnimatePresence>

      {/* Background styles */}
      <style>{`
        .animate-gradient-shift {
          background: linear-gradient(135deg, #dbeafe, #e9d5ff, #e0e7ff, #cffafe);
          background-size: 300% 300%;
          animation: gradient-shift 18s ease-in-out infinite;
          filter: saturate(1.02);
        }
        @keyframes gradient-shift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>
    </div>
  );
};

export default Hub;
