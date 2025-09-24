import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getFirestore, collection, addDoc } from 'firebase/firestore';

// Import all journey components
import JourneySelector from '../components/JourneySelector';
import MindfulBreathJourney from '../components/MindfulBreathJourney';
import DeskYogaJourney from '../components/DeskYogaJourney';
import GuidedVisualizationJourney from '../components/GuidedVisualizationJourney';
import ReflectionComponent from '../components/ReflectionComponent';

// Firebase/localStorage persistence utilities
const saveSessionData = async (sessionData) => {
  try {
    // Try Firebase first
    const db = getFirestore();
    await addDoc(collection(db, 'retreat-sessions'), {
      ...sessionData,
      createdAt: new Date().toISOString(),
      uid: 'guest-user' // In a real app, this would be the authenticated user's ID
    });
    console.log('Session data saved to Firestore');
  } catch (error) {
    console.warn('Firestore unavailable, saving to localStorage:', error);
    // Fallback to localStorage
    const existingSessions = JSON.parse(localStorage.getItem('retreat-sessions') || '[]');
    const newSession = {
      ...sessionData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    existingSessions.push(newSession);
    localStorage.setItem('retreat-sessions', JSON.stringify(existingSessions));
    console.log('Session data saved to localStorage');
  }
};

// Get user stats for badge calculations
const getUserStats = () => {
  try {
    const sessions = JSON.parse(localStorage.getItem('retreat-sessions') || '[]');
    const today = new Date().toDateString();
    const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000).toDateString();
    const twoDaysAgo = new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toDateString();
    
    // Calculate journey counts
    const journeyCounts = {
      breath: sessions.filter(s => s.journeyType === 'breath').length,
      yoga: sessions.filter(s => s.journeyType === 'yoga').length,
      visualization: sessions.filter(s => s.journeyType === 'visualization').length
    };
    
    // Calculate current streak
    const hasSessionToday = sessions.some(s => new Date(s.createdAt).toDateString() === today);
    const hasSessionYesterday = sessions.some(s => new Date(s.createdAt).toDateString() === yesterday);
    const hasSessionTwoDaysAgo = sessions.some(s => new Date(s.createdAt).toDateString() === twoDaysAgo);
    
    let currentStreak = 0;
    if (hasSessionToday) currentStreak++;
    if (hasSessionYesterday) currentStreak++;
    if (hasSessionTwoDaysAgo && hasSessionYesterday) currentStreak++;
    
    return {
      hasCompletedJourney: sessions.length > 0,
      journeyCounts,
      currentStreak,
      totalSessions: sessions.length
    };
  } catch (error) {
    console.error('Error getting user stats:', error);
    return {
      hasCompletedJourney: false,
      journeyCounts: { breath: 0, yoga: 0, visualization: 0 },
      currentStreak: 0,
      totalSessions: 0
    };
  }
};

const Retreat = () => {
  // Core state management
  const [stage, setStage] = useState('choosing'); // 'choosing', 'practicing', 'reflecting'
  const [activeJourney, setActiveJourney] = useState(null); // Journey object
  const [stressBefore, setStressBefore] = useState(3);
  const [retreatSetting, setRetreatSetting] = useState('forest'); // 'forest', 'beach', 'mountain'
  const [journeyStartTime, setJourneyStartTime] = useState(null);
  const [userStats, setUserStats] = useState(getUserStats());

  // Load user stats on component mount
  useEffect(() => {
    setUserStats(getUserStats());
  }, []);

  // Handle journey selection
  const handleJourneySelect = (journey) => {
    setActiveJourney(journey);
    setJourneyStartTime(Date.now());
    setStage('practicing');
  };

  // Handle stress rating submission (from JourneySelector)
  const handleStressRatingSubmit = (rating) => {
    setStressBefore(rating);
  };

  // Handle journey completion
  const handleJourneyComplete = () => {
    setStage('reflecting');
  };

  // Handle reflection data save
  const handleReflectionSave = async (reflectionData) => {
    const journeyDuration = journeyStartTime ? Math.floor((Date.now() - journeyStartTime) / 1000) : 0;
    
    const sessionData = {
      ...reflectionData,
      journeyDuration,
      environment: retreatSetting,
      sessionId: Date.now().toString()
    };

    await saveSessionData(sessionData);
    
    // Update user stats
    setUserStats(getUserStats());
  };

  // Handle return to menu
  const handleReturnHome = () => {
    setStage('choosing');
    setActiveJourney(null);
    setStressBefore(3);
    setJourneyStartTime(null);
  };

  // Handle environment change
  const handleEnvironmentChange = (environment) => {
    setRetreatSetting(environment);
  };

  // Render the appropriate journey component
  const renderJourneyComponent = () => {
    if (!activeJourney) return null;

    const journeyProps = {
      environment: retreatSetting,
      onComplete: handleJourneyComplete
    };

    switch (activeJourney.id) {
      case 'breath':
        return <MindfulBreathJourney {...journeyProps} />;
      case 'yoga':
        return <DeskYogaJourney onComplete={handleJourneyComplete} />;
      case 'visualization':
        return <GuidedVisualizationJourney {...journeyProps} />;
      default:
        return null;
    }
  };

  // Stage transition animations
  const stageVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    },
    exit: { 
      opacity: 0, 
      y: -50,
      transition: { duration: 0.4 }
    }
  };

  return (
    <div className="min-h-screen w-full relative overflow-hidden">
      {/* Video Background (replaces 3D environment) */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <video
          className="w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="/retreat-background.mp4" type="video/mp4" />
        </video>
        {/* Optional dim overlay for readability */}
        <div className="absolute inset-0 bg-black/20" />
      </div>
      
      {/* Content Overlay */}
      <div className="relative z-10 min-h-screen">
        <AnimatePresence mode="wait">
          {stage === 'choosing' && (
            <motion.div
              key="choosing"
              variants={stageVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="min-h-screen"
            >
              <JourneySelector
                onJourneySelect={handleJourneySelect}
                environment={retreatSetting}
                onEnvironmentChange={handleEnvironmentChange}
                onStressRatingSubmit={handleStressRatingSubmit}
              />
            </motion.div>
          )}

          {stage === 'practicing' && (
            <motion.div
              key="practicing"
              variants={stageVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="min-h-screen"
            >
              {renderJourneyComponent()}
            </motion.div>
          )}

          {stage === 'reflecting' && (
            <motion.div
              key="reflecting"
              variants={stageVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="min-h-screen"
            >
              <ReflectionComponent
                stressBefore={stressBefore}
                journeyType={activeJourney?.id}
                journeyDuration={journeyStartTime ? Math.floor((Date.now() - journeyStartTime) / 1000) : 0}
                onSave={handleReflectionSave}
                onReturnHome={handleReturnHome}
                userStats={userStats}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Optional: Debug info in development */}
      {process.env.NODE_ENV === 'development' && (
        <div className="fixed bottom-4 left-4 bg-black bg-opacity-50 text-white p-2 rounded text-xs z-50">
          Stage: {stage} | Journey: {activeJourney?.id || 'none'} | Environment: {retreatSetting}
        </div>
      )}
    </div>
  );
};

export default Retreat;