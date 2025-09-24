import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Howl } from 'howler';
import { useNavigate } from 'react-router-dom';
import { FaVolumeUp, FaVolumeMute } from 'react-icons/fa';
import ParallaxBackground from '../components/ParallaxBackground';

const audioSrc = '/relaxing-audio.mp3';

const Entry = () => {
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const soundRef = useRef(null);
  const navigate = useNavigate();

  if (!soundRef.current) {
    soundRef.current = new Howl({ src: [audioSrc], loop: true, volume: 0.4 });
  }

  const handleAudioToggle = () => {
    if (audioPlaying) {
      soundRef.current.pause();
      setAudioPlaying(false);
    } else {
      soundRef.current.play();
      setAudioPlaying(true);
    }
  };

  const handleMouseMove = (e) => {
    const { innerWidth, innerHeight } = window;
    const x = (e.clientX - innerWidth / 2) / 40;
    const y = (e.clientY - innerHeight / 2) / 40;
    setParallax({ x, y });
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.2, ease: 'easeOut' }}
      className="min-h-screen w-full flex items-center justify-center overflow-hidden relative"
      style={{
        background: 'linear-gradient(120deg, #faf7f2 0%, #ffffff 60%)'
      }}
      onMouseMove={handleMouseMove}
    >
      <ParallaxBackground offsetX={parallax.x} offsetY={parallax.y} />

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-6xl items-center p-6 md:p-10">
        <div className="hidden md:block">
          <div
            className="w-full aspect-square rounded-3xl border bg-white/60 shadow-[0_20px_80px_rgba(34,197,94,0.12)]"
            style={{ borderColor: '#e5e2da', backgroundImage: 'url(https://images.unsplash.com/photo-1501004318641-b39e6451bec6?q=80&w=1200&auto=format&fit=crop)', backgroundSize: 'cover', backgroundPosition: 'center' }}
          />
        </div>

        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <motion.h1
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="text-4xl md:text-6xl font-extrabold tracking-tight"
            style={{ color: '#1d3b2a' }}
          >
            Virtual Therapy Hub
          </motion.h1>
          <motion.p
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.25, duration: 0.8 }}
            className="mt-4 text-lg md:text-xl max-w-xl"
            style={{ color: '#4b5a51' }}
          >
            A warm, sunlit space for calm, reflection, and growth.
          </motion.p>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate('/hub')}
            className="mt-8 px-8 py-4 rounded-2xl font-semibold text-lg shadow-lg"
            style={{ background: '#6fb18a', color: 'white' }}
            onMouseEnter={(e) => (e.currentTarget.style.background = '#5aa479')}
            onMouseLeave={(e) => (e.currentTarget.style.background = '#6fb18a')}
          >
            Explore
          </motion.button>

          <button
            onClick={handleAudioToggle}
            className="mt-4 px-4 py-2 rounded-xl font-medium border inline-flex items-center gap-2"
            style={{
              background: 'white',
              color: '#6fb18a',
              borderColor: '#e5e2da',
              borderWidth: 2
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = '#f3f1ec')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'white')}
            aria-label="Toggle background audio"
          >
            {audioPlaying ? <FaVolumeUp size={18} /> : <FaVolumeMute size={18} />}
            <span>{audioPlaying ? 'Sound on' : 'Sound off'}</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default Entry;
