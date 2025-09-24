import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Howl } from 'howler';
import Lottie from 'lottie-react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import BreathingCircle from './BreathingCircle';

// Environment-specific audio mapping
const environmentAudio = {
  forest: '/audio/forest-ambience.mp3',
  beach: '/audio/ocean-waves.mp3',
  mountain: '/audio/mountain-wind.mp3'
};

// Meditation Lottie Animation Data (placeholder - you would replace with actual Lottie JSON)
const meditationAnimation = {
  v: "5.7.4",
  fr: 30,
  ip: 0,
  op: 90,
  w: 400,
  h: 400,
  nm: "Meditation",
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: "Circle",
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [200, 200] },
        a: { a: 0, k: [0, 0] },
        s: { a: 1, k: [
          { t: 0, s: [80, 80] },
          { t: 45, s: [120, 120] },
          { t: 90, s: [80, 80] }
        ]}
      },
      ao: 0,
      shapes: [{
        ty: "gr",
        it: [{
          d: 1,
          ty: "el",
          s: { a: 0, k: [100, 100] },
          p: { a: 0, k: [0, 0] }
        }, {
          ty: "fl",
          c: { a: 0, k: [0.4, 0.6, 0.9, 1] },
          o: { a: 0, k: 80 }
        }]
      }],
      ip: 0,
      op: 90,
      st: 0
    }
  ]
};

const phases = [
  { name: 'Prepare', duration: 5, instruction: 'Find a comfortable position and close your eyes' },
  { name: 'Breathe', duration: 180, instruction: 'Follow the rhythm of your breath' }, // 3 minutes
  { name: 'Complete', duration: 5, instruction: 'Gently open your eyes when ready' }
];

const MindfulBreathJourney = ({ environment, onComplete }) => {
  const [isActive, setIsActive] = useState(false);
  const [currentPhase, setCurrentPhase] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(phases[0].duration);
  const [totalElapsed, setTotalElapsed] = useState(0);
  const [audioPlaying, setAudioPlaying] = useState(false);
  
  const soundRef = useRef(null);
  const intervalRef = useRef(null);

  // Initialize audio based on environment
  useEffect(() => {
    if (soundRef.current) {
      soundRef.current.unload();
    }
    
    const audioSrc = environmentAudio[environment] || environmentAudio.forest;
    soundRef.current = new Howl({
      src: [audioSrc],
      loop: true,
      volume: 0.3,
      html5: true // Better for longer audio files
    });

    return () => {
      if (soundRef.current) {
        soundRef.current.unload();
      }
    };
  }, [environment]);

  // Timer logic
  useEffect(() => {
    if (isActive) {
      intervalRef.current = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            // Move to next phase
            const nextPhase = currentPhase + 1;
            if (nextPhase >= phases.length) {
              // Journey complete
              setIsActive(false);
              setAudioPlaying(false);
              if (soundRef.current) soundRef.current.pause();
              onComplete();
              return 0;
            } else {
              setCurrentPhase(nextPhase);
              return phases[nextPhase].duration;
            }
          }
          return prev - 1;
        });
        setTotalElapsed((prev) => prev + 1);
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [isActive, currentPhase, onComplete]);

  const toggleJourney = () => {
    setIsActive(!isActive);
    if (!isActive && soundRef.current && audioPlaying) {
      soundRef.current.play();
    } else if (soundRef.current) {
      soundRef.current.pause();
    }
  };

  const toggleAudio = () => {
    if (audioPlaying) {
      soundRef.current.pause();
      setAudioPlaying(false);
    } else {
      soundRef.current.play();
      setAudioPlaying(true);
    }
  };

  const resetJourney = () => {
    setIsActive(false);
    setCurrentPhase(0);
    setTimeRemaining(phases[0].duration);
    setTotalElapsed(0);
    setAudioPlaying(false);
    if (soundRef.current) {
      soundRef.current.pause();
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = ((phases.slice(0, currentPhase).reduce((acc, phase) => acc + phase.duration, 0) + (phases[currentPhase].duration - timeRemaining)) / phases.reduce((acc, phase) => acc + phase.duration, 0)) * 100;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      <motion.div
        className="w-full max-w-2xl"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Header */}
        <div className="text-center mb-8">
          <motion.h1
            className="text-3xl md:text-4xl font-bold mb-3"
            style={{ color: 'var(--primary-text)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Mindful Breathing
          </motion.h1>
          <motion.p
            className="text-lg opacity-80"
            style={{ color: 'var(--secondary-text)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            {phases[currentPhase].name} • {formatTime(timeRemaining)} remaining
          </motion.p>
        </div>

        {/* Progress Bar */}
        <motion.div
          className="w-full bg-gray-200 rounded-full h-2 mb-8 overflow-hidden"
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            className="h-full rounded-full"
            style={{ background: 'linear-gradient(90deg, var(--trustworthy-blue), var(--optimistic-amber))' }}
            initial={{ width: '0%' }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </motion.div>

        {/* Main Content Area */}
        <div className="flex flex-col items-center space-y-8">
          {/* Meditation Visual */}
          <div className="relative">
            {currentPhase === 1 ? (
              // Show breathing circle during main breathing phase
              <BreathingCircle running={isActive} />
            ) : (
              // Show Lottie animation for prepare/complete phases
              <div className="w-64 h-64 flex items-center justify-center">
                <Lottie
                  animationData={meditationAnimation}
                  loop={true}
                  className="w-full h-full"
                />
              </div>
            )}
            
            {/* Overlay instruction */}
            <motion.div
              className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 text-center"
              key={currentPhase}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <p className="text-lg font-medium" style={{ color: 'var(--primary-text)' }}>
                {phases[currentPhase].instruction}
              </p>
            </motion.div>
          </div>

          {/* Controls */}
          <motion.div
            className="flex items-center space-x-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <motion.button
              onClick={toggleJourney}
              className="flex items-center justify-center w-16 h-16 rounded-full text-white shadow-lg"
              style={{ background: 'var(--trustworthy-blue)' }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {isActive ? <Pause size={24} /> : <Play size={24} />}
            </motion.button>

            <motion.button
              onClick={toggleAudio}
              className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                audioPlaying 
                  ? 'bg-green-100 text-green-700 border-green-200' 
                  : 'bg-gray-100 text-gray-600 border-gray-200'
              } border`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {audioPlaying ? 'Audio On' : 'Audio Off'}
            </motion.button>

            <motion.button
              onClick={resetJourney}
              className="p-3 rounded-xl text-gray-600 hover:bg-gray-100 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <RotateCcw size={20} />
            </motion.button>
          </motion.div>

          {/* Environment Info */}
          <motion.div
            className="text-center text-sm opacity-70"
            style={{ color: 'var(--secondary-text)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            <p>
              🌿 You're in the {environment} • {audioPlaying ? 'Ambient sounds are playing' : 'Try turning on ambient sounds for deeper immersion'}
            </p>
          </motion.div>

          {/* Breathing Guidance (only during breathing phase) */}
          <AnimatePresence>
            {currentPhase === 1 && isActive && (
              <motion.div
                className="text-center space-y-2"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <p className="text-sm" style={{ color: 'var(--secondary-text)' }}>
                  Focus on the gentle rise and fall of your breath
                </p>
                <p className="text-xs opacity-70" style={{ color: 'var(--secondary-text)' }}>
                  If your mind wanders, gently guide it back to your breathing
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

export default MindfulBreathJourney;