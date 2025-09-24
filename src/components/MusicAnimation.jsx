import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import Lottie from 'lottie-react';

// Since we can't load external Lottie files, we'll create a beautiful animated music visualization
const MusicAnimation = () => {
  const [isPlaying, setIsPlaying] = useState(true);

  // Since we don't have access to external Lottie files, let's create a custom animated music visualization
  const musicNotesVariants = {
    float: {
      y: [0, -20, 0],
      rotate: [0, 5, -5, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const waveVariants = {
    wave: (i) => ({
      scaleY: [1, 1.5, 0.5, 1.2, 1],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut",
        delay: i * 0.1
      }
    })
  };

  const particleVariants = {
    float: (i) => ({
      y: [0, -30, 0],
      x: [0, Math.sin(i) * 10, 0],
      opacity: [0.3, 1, 0.3],
      transition: {
        duration: 4 + i * 0.5,
        repeat: Infinity,
        ease: "easeInOut",
        delay: i * 0.3
      }
    })
  };

  return (
    <div className="relative h-full min-h-[400px] flex items-center justify-center">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-100/30 via-blue-100/30 to-green-100/30 rounded-3xl"></div>
      
      {/* Animated Background Blobs */}
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute top-10 left-10 w-20 h-20 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full opacity-20 blur-xl"
      />
      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          rotate: [360, 180, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute bottom-10 right-10 w-32 h-32 bg-gradient-to-br from-blue-200 to-green-200 rounded-full opacity-20 blur-xl"
      />

      {/* Main Animation Container */}
      <div className="relative z-10 flex flex-col items-center justify-center p-8">
        
        {/* Headphones Icon with Glow */}
        <motion.div
          animate={{
            scale: [1, 1.05, 1],
            rotateY: [0, 10, -10, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="mb-8"
        >
          <div className="relative">
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute inset-0 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full blur-lg"
            />
            <svg
              width="120"
              height="120"
              viewBox="0 0 120 120"
              className="relative z-10"
            >
              <defs>
                <linearGradient id="headphoneGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#8B5CF6" />
                  <stop offset="50%" stopColor="#3B82F6" />
                  <stop offset="100%" stopColor="#06B6D4" />
                </linearGradient>
              </defs>
              <motion.path
                d="M60 20C40 20 24 36 24 56v24c0 8 6 14 14 14h8c4 0 8-4 8-8V66c0-4-4-8-8-8h-6v-2c0-16 14-30 30-30s30 14 30 30v2h-6c-4 0-8 4-8 8v20c0 4 4 8 8 8h8c8 0 14-6 14-14V56c0-20-16-36-36-36z"
                fill="url(#headphoneGradient)"
                stroke="#4F46E5"
                strokeWidth="2"
                animate={{
                  strokeDasharray: [0, 200],
                  strokeDashoffset: [0, -200],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </svg>
          </div>
        </motion.div>

        {/* Floating Music Notes */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={musicNotesVariants}
              animate="float"
              className="absolute"
              style={{
                left: `${20 + (i * 10)}%`,
                top: `${30 + Math.sin(i) * 20}%`,
              }}
            >
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.4, 0.8, 0.4],
                }}
                transition={{
                  duration: 2 + i * 0.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.3
                }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" className="text-purple-400">
                  <path
                    fill="currentColor"
                    d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"
                  />
                </svg>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Audio Waveform */}
        <motion.div
          className="flex items-end justify-center space-x-1 mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={waveVariants}
              animate="wave"
              className="bg-gradient-to-t from-purple-400 to-blue-400 rounded-full"
              style={{
                width: '4px',
                height: `${20 + Math.sin(i) * 10}px`,
              }}
            />
          ))}
        </motion.div>

        {/* Floating Particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={particleVariants}
              animate="float"
              className="absolute w-2 h-2 bg-gradient-to-br from-purple-300 to-blue-300 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
            />
          ))}
        </div>

        {/* Pulsing Ring */}
        <motion.div
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeOut"
          }}
          className="absolute inset-0 border-2 border-purple-300 rounded-full"
        />

        {/* Text Animation */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 2 }}
          className="mt-12 text-center"
        >
          <motion.h3
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "linear"
            }}
            className="text-lg font-semibold bg-gradient-to-r from-purple-600 via-blue-600 to-green-600 bg-clip-text text-transparent"
            style={{
              backgroundSize: '200% auto',
            }}
          >
            Feel the Rhythm
          </motion.h3>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.5 }}
            className="text-gray-600 mt-2"
          >
            Discover music that matches your soul
          </motion.p>
        </motion.div>
      </div>

      {/* Reduced Motion Alternative */}
      <div className="sr-only">
        Music visualization with floating musical notes, headphones icon, and audio waveform animation
      </div>
    </div>
  );
};

export default MusicAnimation;