import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Howl } from 'howler';
import { Play, Pause, Volume2, VolumeX, RotateCcw } from 'lucide-react';

// Environment-specific visualization scripts
const visualizationScripts = {
  forest: {
    title: 'Forest Sanctuary',
    audioSrc: '/audio/forest-meditation.mp3',
    script: [
      { time: 0, text: 'Close your eyes and take three deep breaths...' },
      { time: 15, text: 'Imagine yourself walking into a peaceful forest...' },
      { time: 45, text: 'Feel the soft earth beneath your feet...' },
      { time: 75, text: 'Listen to the gentle rustling of leaves...' },
      { time: 105, text: 'Notice the dappled sunlight filtering through the trees...' },
      { time: 135, text: 'Find a comfortable spot to sit and rest...' },
      { time: 165, text: 'Breathe in the fresh, clean air...' },
      { time: 195, text: 'Feel completely safe and at peace...' },
      { time: 225, text: 'Take a moment to appreciate this tranquil space...' },
      { time: 255, text: 'When ready, slowly open your eyes and return...' }
    ]
  },
  beach: {
    title: 'Ocean Meditation',
    audioSrc: '/audio/beach-meditation.mp3',
    script: [
      { time: 0, text: 'Settle into a comfortable position and breathe deeply...' },
      { time: 15, text: 'Picture yourself on a warm, sandy beach...' },
      { time: 45, text: 'Feel the warmth of the sun on your skin...' },
      { time: 75, text: 'Listen to the rhythmic sound of waves...' },
      { time: 105, text: 'Watch as each wave gently kisses the shore...' },
      { time: 135, text: 'Feel the soft sand between your toes...' },
      { time: 165, text: 'Let the ocean breeze wash away your stress...' },
      { time: 195, text: 'You are completely relaxed and peaceful...' },
      { time: 225, text: 'Carry this calm feeling with you...' },
      { time: 255, text: 'Gently return your awareness to the present...' }
    ]
  },
  mountain: {
    title: 'Mountain Peak Meditation',
    audioSrc: '/audio/mountain-meditation.mp3',
    script: [
      { time: 0, text: 'Take a deep breath and center yourself...' },
      { time: 15, text: 'Imagine standing atop a majestic mountain...' },
      { time: 45, text: 'Feel the crisp, clean mountain air...' },
      { time: 75, text: 'Notice the vast landscape stretching before you...' },
      { time: 105, text: 'You are strong and grounded like the mountain...' },
      { time: 135, text: 'Feel connected to the earth beneath you...' },
      { time: 165, text: 'Let go of any worries or tensions...' },
      { time: 195, text: 'You are at peace with yourself and the world...' },
      { time: 225, text: 'Remember this feeling of inner strength...' },
      { time: 255, text: 'Slowly return to the present moment...' }
    ]
  }
};

const GuidedVisualizationJourney = ({ environment, onComplete }) => {
  const [isActive, setIsActive] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [currentScript, setCurrentScript] = useState('');
  const [showScript, setShowScript] = useState(true);
  
  const soundRef = useRef(null);
  const intervalRef = useRef(null);
  const totalDuration = 300; // 5 minutes
  
  const visualization = visualizationScripts[environment] || visualizationScripts.forest;

  // Initialize audio
  useEffect(() => {
    if (soundRef.current) {
      soundRef.current.unload();
    }
    
    soundRef.current = new Howl({
      src: [visualization.audioSrc],
      loop: false,
      volume: 0.7,
      html5: true,
      onload: () => console.log('Audio loaded'),
      onloaderror: (id, error) => console.log('Audio load error:', error)
    });

    return () => {
      if (soundRef.current) {
        soundRef.current.unload();
      }
    };
  }, [environment, visualization.audioSrc]);

  // Timer and script logic
  useEffect(() => {
    if (isActive) {
      intervalRef.current = setInterval(() => {
        setCurrentTime((prev) => {
          const newTime = prev + 1;
          
          // Check if we should show a new script line
          const currentScriptLine = visualization.script.find(
            (line, index) => {
              const nextLine = visualization.script[index + 1];
              return line.time <= newTime && (!nextLine || newTime < nextLine.time);
            }
          );
          
          if (currentScriptLine && currentScriptLine.text !== currentScript) {
            setCurrentScript(currentScriptLine.text);
          }

          // Complete journey
          if (newTime >= totalDuration) {
            setIsActive(false);
            setAudioPlaying(false);
            if (soundRef.current) soundRef.current.stop();
            onComplete();
            return totalDuration;
          }
          
          return newTime;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [isActive, visualization.script, currentScript, onComplete]);

  const startJourney = () => {
    setIsActive(true);
    if (soundRef.current && audioPlaying) {
      soundRef.current.play();
    }
  };

  const pauseJourney = () => {
    setIsActive(!isActive);
    if (soundRef.current) {
      if (isActive) {
        soundRef.current.pause();
      } else if (audioPlaying) {
        soundRef.current.play();
      }
    }
  };

  const toggleAudio = () => {
    if (audioPlaying) {
      soundRef.current.pause();
      setAudioPlaying(false);
    } else {
      if (isActive) {
        soundRef.current.play();
      }
      setAudioPlaying(true);
    }
  };

  const resetJourney = () => {
    setIsActive(false);
    setCurrentTime(0);
    setAudioPlaying(false);
    setCurrentScript('');
    if (soundRef.current) {
      soundRef.current.stop();
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = (currentTime / totalDuration) * 100;
  const timeRemaining = totalDuration - currentTime;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative">
      {/* Content Overlay */}
      <motion.div
        className="w-full max-w-4xl z-10 relative"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* Header */}
        <div className="text-center mb-8">
          <motion.h1
            className="text-4xl md:text-5xl font-bold mb-3 text-white"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            {visualization.title}
          </motion.h1>
          <motion.p
            className="text-xl opacity-90 text-white"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            {formatTime(timeRemaining)} remaining
          </motion.p>
        </div>

        {/* Progress Bar */}
        <motion.div
          className="w-full bg-white bg-opacity-20 rounded-full h-2 mb-8 backdrop-blur-sm"
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="h-full rounded-full bg-white"
            initial={{ width: '0%' }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
          />
        </motion.div>

        {/* Main Content Area */}
        <div className="text-center space-y-8">
          {/* Script Display */}
          <AnimatePresence mode="wait">
            {showScript && currentScript && (
              <motion.div
                key={currentScript}
                className="min-h-[120px] flex items-center justify-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.8 }}
              >
                <div className="bg-white bg-opacity-10 backdrop-blur-md rounded-3xl p-8 max-w-3xl">
                  <p className="text-2xl md:text-3xl font-medium text-white leading-relaxed">
                    {currentScript}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Breathing Indicator (when no script) */}
          <AnimatePresence>
            {!currentScript && isActive && (
              <motion.div
                className="flex flex-col items-center"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
              >
                <motion.div
                  className="w-32 h-32 border-4 border-white border-opacity-30 rounded-full mb-6"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                  <div className="w-full h-full bg-white bg-opacity-10 rounded-full flex items-center justify-center">
                    <span className="text-white text-lg font-medium">Breathe</span>
                  </div>
                </motion.div>
                <p className="text-white text-lg opacity-80">
                  Let your mind wander freely...
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Initial State */}
          <AnimatePresence>
            {!isActive && currentTime === 0 && (
              <motion.div
                className="space-y-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="bg-white bg-opacity-10 backdrop-blur-md rounded-3xl p-8">
                  <p className="text-xl text-white mb-4">
                    Welcome to your guided visualization journey
                  </p>
                  <p className="text-white opacity-80">
                    Find a comfortable position, put on headphones if available, and prepare to relax deeply.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Controls */}
        <motion.div
          className="flex justify-center items-center space-x-6 mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          {/* Main Play/Pause Button */}
          <motion.button
            onClick={isActive ? pauseJourney : startJourney}
            className="flex items-center justify-center w-20 h-20 rounded-full bg-white bg-opacity-90 text-gray-800 shadow-2xl"
            whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.95)" }}
            whileTap={{ scale: 0.95 }}
          >
            {isActive ? <Pause size={32} /> : <Play size={32} />}
          </motion.button>

          {/* Audio Toggle */}
          <motion.button
            onClick={toggleAudio}
            className={`flex items-center justify-center w-14 h-14 rounded-full shadow-xl ${
              audioPlaying 
                ? 'bg-green-500 text-white' 
                : 'bg-white bg-opacity-20 text-white'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {audioPlaying ? <Volume2 size={20} /> : <VolumeX size={20} />}
          </motion.button>

          {/* Reset Button */}
          <motion.button
            onClick={resetJourney}
            className="flex items-center justify-center w-14 h-14 rounded-full bg-white bg-opacity-20 text-white shadow-xl"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <RotateCcw size={20} />
          </motion.button>

          {/* Script Toggle */}
          <motion.button
            onClick={() => setShowScript(!showScript)}
            className="px-4 py-2 rounded-full bg-white bg-opacity-20 text-white text-sm font-medium"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {showScript ? 'Hide Text' : 'Show Text'}
          </motion.button>
        </motion.div>

        {/* Environment Info */}
        <motion.div
          className="text-center mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          <p className="text-white opacity-70 text-sm">
            🌿 Immersed in the {environment} • {audioPlaying ? 'Guided audio is playing' : 'Try enabling audio for the full experience'}
          </p>
        </motion.div>

        {/* Helpful Tips */}
        <AnimatePresence>
          {!isActive && (
            <motion.div
              className="mt-8 grid md:grid-cols-3 gap-4 text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: 1 }}
            >
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-4">
                <div className="text-2xl mb-2">🎧</div>
                <p className="text-white text-sm">Use headphones for the best experience</p>
              </div>
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-4">
                <div className="text-2xl mb-2">👁️</div>
                <p className="text-white text-sm">Close your eyes and let your imagination flow</p>
              </div>
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-4">
                <div className="text-2xl mb-2">🧘</div>
                <p className="text-white text-sm">Don't worry if your mind wanders</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default GuidedVisualizationJourney;