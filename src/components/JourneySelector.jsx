import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings, Mountain, Waves, Trees } from 'lucide-react';

const journeys = [
  {
    id: 'breath',
    title: 'Mindful Breath',
    duration: '3 Mins',
    description: 'Center yourself with guided breathing and gentle meditation',
    image: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    icon: '🧘‍♀️'
  },
  {
    id: 'yoga',
    title: 'Desk Yoga',
    duration: '2 Mins',
    description: 'Release tension with simple stretches perfect for your workspace',
    image: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    icon: '🧘‍♂️'
  },
  {
    id: 'visualization',
    title: 'Guided Visualization',
    duration: '5 Mins',
    description: 'Journey through peaceful landscapes in your mind',
    image: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    icon: '🌅'
  }
];

const environments = [
  { id: 'forest', name: 'Forest', icon: Trees, color: '#228B22' },
  { id: 'beach', name: 'Beach', icon: Waves, color: '#006994' },
  { id: 'mountain', name: 'Mountain', icon: Mountain, color: '#696969' }
];

const JourneySelector = ({ onJourneySelect, environment, onEnvironmentChange, onStressRatingSubmit }) => {
  const [showSettings, setShowSettings] = useState(false);
  const [stressBefore, setStressBefore] = useState(5);
  const [showStressRating, setShowStressRating] = useState(false);
  const [selectedJourney, setSelectedJourney] = useState(null);

  const handleJourneyClick = (journey) => {
    setSelectedJourney(journey);
    setShowStressRating(true);
  };

  const handleStressSubmit = () => {
    onStressRatingSubmit(stressBefore);
    onJourneySelect(selectedJourney);
    setShowStressRating(false);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  const settingsVariants = {
    hidden: { opacity: 0, scale: 0.9, y: -10 },
    visible: { opacity: 1, scale: 1, y: 0 }
  };

  return (
    <motion.div
      className="min-h-screen flex flex-col items-center justify-center p-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header with Settings */}
      <motion.div 
        className="w-full max-w-4xl flex justify-between items-center mb-12"
        variants={cardVariants}
      >
        <div>
          <h1 className="text-4xl md:text-5xl font-bold mb-3" style={{ color: 'var(--primary-text)' }}>
            Choose Your Path to Calm
          </h1>
          <p className="text-lg opacity-80" style={{ color: 'var(--secondary-text)' }}>
            Select a journey that speaks to your current needs
          </p>
        </div>
        
        <motion.button
          onClick={() => setShowSettings(!showSettings)}
          className="p-3 rounded-full shadow-lg transition-all duration-300"
          style={{ 
            background: 'var(--white)', 
            color: 'var(--trustworthy-blue)' 
          }}
          whileHover={{ scale: 1.05, rotate: 90 }}
          whileTap={{ scale: 0.95 }}
        >
          <Settings size={24} />
        </motion.button>
      </motion.div>

      {/* Environment Settings Panel */}
      <AnimatePresence>
        {showSettings && (
          <motion.div
            className="w-full max-w-2xl mb-8 p-6 rounded-2xl shadow-lg border"
            style={{ background: 'var(--white)' }}
            variants={settingsVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            <h3 className="text-xl font-semibold mb-4" style={{ color: 'var(--primary-text)' }}>
              Choose Your Retreat Setting
            </h3>
            <div className="grid grid-cols-3 gap-4">
              {environments.map((env) => (
                <motion.button
                  key={env.id}
                  onClick={() => onEnvironmentChange(env.id)}
                  className={`p-4 rounded-xl flex flex-col items-center space-y-2 transition-all duration-300 ${
                    environment === env.id ? 'ring-2 ring-opacity-50' : ''
                  }`}
                  style={{
                    background: environment === env.id ? `${env.color}20` : 'var(--light-gray)',
                    ringColor: env.color
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <env.icon size={32} color={env.color} />
                  <span className="font-medium" style={{ color: 'var(--primary-text)' }}>
                    {env.name}
                  </span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Journey Cards */}
      <motion.div 
        className="grid md:grid-cols-3 gap-6 w-full max-w-6xl"
        variants={containerVariants}
      >
        {journeys.map((journey, index) => (
          <motion.div
            key={journey.id}
            className="group cursor-pointer"
            variants={cardVariants}
            whileHover={{ scale: 1.03, y: -5 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleJourneyClick(journey)}
          >
            <div className="relative overflow-hidden rounded-3xl shadow-xl h-80 p-6 flex flex-col justify-between">
              {/* Background Gradient */}
              <div 
                className="absolute inset-0 opacity-90"
                style={{ background: journey.image }}
              />
              
              {/* Content */}
              <div className="relative z-10 text-white">
                <div className="text-4xl mb-4">{journey.icon}</div>
                <span className="inline-block px-3 py-1 bg-white bg-opacity-20 rounded-full text-sm font-medium mb-3">
                  {journey.duration}
                </span>
                <h3 className="text-2xl font-bold mb-2">{journey.title}</h3>
              </div>
              
              <div className="relative z-10 text-white">
                <p className="text-white opacity-90 text-sm leading-relaxed">
                  {journey.description}
                </p>
              </div>

              {/* Hover Effect */}
              <motion.div
                className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                initial={false}
              />
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Stress Rating Modal */}
      <AnimatePresence>
        {showStressRating && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-6 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white rounded-3xl p-8 max-w-md w-full"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
            >
              <h3 className="text-2xl font-bold mb-4" style={{ color: 'var(--primary-text)' }}>
                How are you feeling right now?
              </h3>
              <p className="text-sm mb-6" style={{ color: 'var(--secondary-text)' }}>
                Rate your current stress level to track your progress
              </p>
              
              <div className="mb-6">
                <div className="flex justify-between text-sm mb-2" style={{ color: 'var(--secondary-text)' }}>
                  <span>Very Calm</span>
                  <span>Very Stressed</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={stressBefore}
                  onChange={(e) => setStressBefore(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, #4ade80 0%, #4ade80 ${(stressBefore-1)*25}%, #e5e7eb ${(stressBefore-1)*25}%, #e5e7eb 100%)`
                  }}
                />
                <div className="text-center mt-2">
                  <span className="text-2xl font-bold" style={{ color: 'var(--trustworthy-blue)' }}>
                    {stressBefore}
                  </span>
                </div>
              </div>

              <div className="flex gap-3">
                <motion.button
                  onClick={() => setShowStressRating(false)}
                  className="flex-1 py-3 px-6 rounded-xl font-medium border"
                  style={{ 
                    color: 'var(--primary-text)',
                    borderColor: 'var(--light-gray)'
                  }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Cancel
                </motion.button>
                <motion.button
                  onClick={handleStressSubmit}
                  className="flex-1 py-3 px-6 rounded-xl font-medium text-white"
                  style={{ background: 'var(--trustworthy-blue)' }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Begin Journey
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tip */}
      <motion.div 
        className="mt-12 text-center max-w-2xl"
        variants={cardVariants}
      >
        <p className="text-sm opacity-70" style={{ color: 'var(--secondary-text)' }}>
          💡 Pro tip: Find a quiet space, put on headphones, and allow yourself to fully immerse in the experience
        </p>
      </motion.div>
    </motion.div>
  );
};

export default JourneySelector;