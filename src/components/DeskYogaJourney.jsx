import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Lottie from 'lottie-react';
import { Play, Pause, SkipForward, RotateCcw } from 'lucide-react';

// Placeholder Lottie animation data for yoga poses
// In a real implementation, you would load actual Lottie JSON files
const yogaPoses = [
  {
    id: 'neck-rolls',
    name: 'Neck Rolls',
    duration: 20,
    instruction: 'Gently roll your neck in a slow circle. Breathe deeply.',
    benefits: 'Releases neck tension',
    lottieData: {
      v: "5.7.4", fr: 30, ip: 0, op: 60, w: 400, h: 400,
      layers: [
        {
          ty: 4, nm: "Head", 
          ks: {
            p: { a: 0, k: [200, 150] },
            r: { a: 1, k: [
              { t: 0, s: [0] },
              { t: 15, s: [45] },
              { t: 30, s: [90] },
              { t: 45, s: [135] },
              { t: 60, s: [180] }
            ]},
            s: { a: 0, k: [100, 100] }
          },
          shapes: [{
            ty: "gr",
            it: [{
              ty: "el", s: { a: 0, k: [60, 80] }
            }, {
              ty: "fl", c: { a: 0, k: [0.8, 0.6, 0.4, 1] }
            }]
          }]
        }
      ]
    }
  },
  {
    id: 'shoulder-shrugs',
    name: 'Shoulder Shrugs',
    duration: 25,
    instruction: 'Lift your shoulders to your ears, hold for 2 seconds, then release.',
    benefits: 'Relieves shoulder tension',
    lottieData: {
      v: "5.7.4", fr: 30, ip: 0, op: 75, w: 400, h: 400,
      layers: [
        {
          ty: 4, nm: "Shoulders",
          ks: {
            p: { a: 1, k: [
              { t: 0, s: [200, 200] },
              { t: 25, s: [200, 160] },
              { t: 50, s: [200, 200] },
              { t: 75, s: [200, 160] }
            ]},
            s: { a: 0, k: [100, 100] }
          },
          shapes: [{
            ty: "gr",
            it: [{
              ty: "rc", s: { a: 0, k: [120, 40] }, r: { a: 0, k: 20 }
            }, {
              ty: "fl", c: { a: 0, k: [0.2, 0.7, 0.9, 1] }
            }]
          }]
        }
      ]
    }
  },
  {
    id: 'spinal-twist',
    name: 'Seated Spinal Twist',
    duration: 30,
    instruction: 'Sit tall, place your right hand on your left knee, and gently twist to the left.',
    benefits: 'Improves spinal mobility',
    lottieData: {
      v: "5.7.4", fr: 30, ip: 0, op: 90, w: 400, h: 400,
      layers: [
        {
          ty: 4, nm: "Torso",
          ks: {
            p: { a: 0, k: [200, 250] },
            r: { a: 1, k: [
              { t: 0, s: [0] },
              { t: 30, s: [-20] },
              { t: 60, s: [20] },
              { t: 90, s: [0] }
            ]},
            s: { a: 0, k: [100, 100] }
          },
          shapes: [{
            ty: "gr",
            it: [{
              ty: "rc", s: { a: 0, k: [80, 120] }, r: { a: 0, k: 10 }
            }, {
              ty: "fl", c: { a: 0, k: [0.9, 0.7, 0.2, 1] }
            }]
          }]
        }
      ]
    }
  },
  {
    id: 'wrist-circles',
    name: 'Wrist Circles',
    duration: 20,
    instruction: 'Extend your arms and rotate your wrists in slow circles.',
    benefits: 'Prevents wrist strain',
    lottieData: {
      v: "5.7.4", fr: 30, ip: 0, op: 60, w: 400, h: 400,
      layers: [
        {
          ty: 4, nm: "Wrists",
          ks: {
            p: { a: 0, k: [200, 200] },
            r: { a: 1, k: [
              { t: 0, s: [0] },
              { t: 15, s: [90] },
              { t: 30, s: [180] },
              { t: 45, s: [270] },
              { t: 60, s: [360] }
            ]},
            s: { a: 0, k: [100, 100] }
          },
          shapes: [{
            ty: "gr",
            it: [{
              ty: "el", s: { a: 0, k: [30, 30] }
            }, {
              ty: "fl", c: { a: 0, k: [0.6, 0.9, 0.3, 1] }
            }]
          }]
        }
      ]
    }
  },
  {
    id: 'deep-breathing',
    name: 'Deep Breathing',
    duration: 25,
    instruction: 'Take 5 deep breaths. Inhale through your nose, exhale through your mouth.',
    benefits: 'Calms the nervous system',
    lottieData: {
      v: "5.7.4", fr: 30, ip: 0, op: 75, w: 400, h: 400,
      layers: [
        {
          ty: 4, nm: "Chest",
          ks: {
            p: { a: 0, k: [200, 200] },
            s: { a: 1, k: [
              { t: 0, s: [100, 100] },
              { t: 25, s: [110, 105] },
              { t: 50, s: [100, 100] },
              { t: 75, s: [110, 105] }
            ]}
          },
          shapes: [{
            ty: "gr",
            it: [{
              ty: "el", s: { a: 0, k: [100, 80] }
            }, {
              ty: "fl", c: { a: 0, k: [0.5, 0.8, 0.9, 0.7] }
            }]
          }]
        }
      ]
    }
  }
];

const DeskYogaJourney = ({ onComplete }) => {
  const [currentPoseIndex, setCurrentPoseIndex] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(yogaPoses[0].duration);
  const [isPaused, setIsPaused] = useState(false);
  
  const intervalRef = useRef(null);
  const totalDuration = yogaPoses.reduce((acc, pose) => acc + pose.duration, 0);
  const elapsedTime = yogaPoses.slice(0, currentPoseIndex).reduce((acc, pose) => acc + pose.duration, 0) + (yogaPoses[currentPoseIndex].duration - timeRemaining);
  const progress = (elapsedTime / totalDuration) * 100;

  // Timer logic
  useEffect(() => {
    if (isActive && !isPaused) {
      intervalRef.current = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            // Move to next pose
            const nextIndex = currentPoseIndex + 1;
            if (nextIndex >= yogaPoses.length) {
              // Journey complete
              setIsActive(false);
              onComplete();
              return 0;
            } else {
              setCurrentPoseIndex(nextIndex);
              return yogaPoses[nextIndex].duration;
            }
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [isActive, isPaused, currentPoseIndex, onComplete]);

  const startJourney = () => {
    setIsActive(true);
    setIsPaused(false);
  };

  const pauseJourney = () => {
    setIsPaused(!isPaused);
  };

  const nextPose = () => {
    if (currentPoseIndex < yogaPoses.length - 1) {
      setCurrentPoseIndex(currentPoseIndex + 1);
      setTimeRemaining(yogaPoses[currentPoseIndex + 1].duration);
    }
  };

  const resetJourney = () => {
    setIsActive(false);
    setIsPaused(false);
    setCurrentPoseIndex(0);
    setTimeRemaining(yogaPoses[0].duration);
  };

  const formatTime = (seconds) => {
    return `0:${seconds.toString().padStart(2, '0')}`;
  };

  const currentPose = yogaPoses[currentPoseIndex];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      <motion.div
        className="w-full max-w-3xl"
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
            transition={{ delay: 0.2 }}
          >
            Desk Yoga Flow
          </motion.h1>
          <motion.p
            className="text-lg opacity-80"
            style={{ color: 'var(--secondary-text)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Release tension with gentle stretches • {formatTime(Math.ceil(totalDuration - elapsedTime))} remaining
          </motion.p>
        </div>

        {/* Progress Bar */}
        <motion.div
          className="w-full bg-gray-200 rounded-full h-3 mb-8 overflow-hidden"
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            className="h-full rounded-full"
            style={{ background: 'linear-gradient(90deg, #f093fb, #f5576c)' }}
            initial={{ width: '0%' }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </motion.div>

        {/* Pose Counter */}
        <div className="flex justify-center mb-6">
          <div className="flex space-x-2">
            {yogaPoses.map((_, index) => (
              <motion.div
                key={index}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentPoseIndex 
                    ? 'bg-pink-500 scale-125' 
                    : index < currentPoseIndex 
                    ? 'bg-green-400' 
                    : 'bg-gray-300'
                }`}
                initial={{ scale: 0 }}
                animate={{ scale: index <= currentPoseIndex ? 1 : 0.8 }}
                transition={{ delay: index * 0.1 }}
              />
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Lottie Animation */}
          <motion.div
            className="flex justify-center"
            key={currentPoseIndex}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="relative">
              <div className="w-80 h-80 bg-gradient-to-br from-pink-100 to-purple-100 rounded-3xl flex items-center justify-center shadow-lg">
                <Lottie
                  animationData={currentPose.lottieData}
                  loop={true}
                  className="w-64 h-64"
                />
              </div>
              
              {/* Timer Circle */}
              <div className="absolute top-4 right-4 w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center">
                <div className="text-center">
                  <div className="text-sm font-bold text-pink-600">
                    {formatTime(timeRemaining)}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Instructions */}
          <motion.div
            className="space-y-6"
            key={currentPoseIndex}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div>
              <h2 className="text-2xl font-bold mb-2" style={{ color: 'var(--primary-text)' }}>
                {currentPose.name}
              </h2>
              <p className="text-sm text-pink-600 font-medium mb-4">
                {currentPose.benefits}
              </p>
            </div>

            <div className="bg-gradient-to-r from-pink-50 to-purple-50 p-6 rounded-2xl">
              <h3 className="text-lg font-semibold mb-3" style={{ color: 'var(--primary-text)' }}>
                How to do it:
              </h3>
              <p className="text-base leading-relaxed" style={{ color: 'var(--secondary-text)' }}>
                {currentPose.instruction}
              </p>
            </div>

            {/* Breathing Tip */}
            <motion.div
              className="bg-blue-50 p-4 rounded-xl border-l-4 border-blue-400"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <p className="text-sm text-blue-700">
                💡 <strong>Remember:</strong> Breathe deeply and move slowly. Listen to your body.
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* Controls */}
        <motion.div
          className="flex justify-center items-center space-x-4 mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          {!isActive ? (
            <motion.button
              onClick={startJourney}
              className="flex items-center justify-center px-8 py-4 rounded-2xl text-white font-semibold shadow-lg"
              style={{ background: 'linear-gradient(135deg, #f093fb, #f5576c)' }}
              whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(240, 147, 251, 0.4)" }}
              whileTap={{ scale: 0.95 }}
            >
              <Play size={24} className="mr-2" />
              Start Yoga Flow
            </motion.button>
          ) : (
            <>
              <motion.button
                onClick={pauseJourney}
                className="flex items-center justify-center w-14 h-14 rounded-full text-white shadow-lg"
                style={{ background: 'var(--trustworthy-blue)' }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {isPaused ? <Play size={20} /> : <Pause size={20} />}
              </motion.button>

              <motion.button
                onClick={nextPose}
                disabled={currentPoseIndex >= yogaPoses.length - 1}
                className="flex items-center justify-center w-14 h-14 rounded-full text-white shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ background: 'var(--optimistic-amber)' }}
                whileHover={{ scale: currentPoseIndex < yogaPoses.length - 1 ? 1.05 : 1 }}
                whileTap={{ scale: currentPoseIndex < yogaPoses.length - 1 ? 0.95 : 1 }}
              >
                <SkipForward size={20} />
              </motion.button>

              <motion.button
                onClick={resetJourney}
                className="flex items-center justify-center w-14 h-14 rounded-full text-gray-600 bg-gray-100 shadow-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <RotateCcw size={20} />
              </motion.button>
            </>
          )}
        </motion.div>

        {/* Motivational Message */}
        <motion.div
          className="text-center mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <p className="text-sm opacity-70" style={{ color: 'var(--secondary-text)' }}>
            🌟 You're doing great! Small movements can make a big difference in how you feel.
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default DeskYogaJourney;