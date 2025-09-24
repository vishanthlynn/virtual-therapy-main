import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Award, Zap, Heart, CheckCircle, Home } from 'lucide-react';

// Badge system
const badges = [
  {
    id: 'first-journey',
    name: 'First Steps',
    description: 'Completed your first retreat journey',
    icon: '🌱',
    color: '#10B981'
  },
  {
    id: 'stress-reducer',
    name: 'Stress Buster',
    description: 'Reduced stress level by 2+ points',
    icon: '💪',
    color: '#F59E0B'
  },
  {
    id: 'consistent',
    name: '3-Day Streak',
    description: 'Completed retreats for 3 consecutive days',
    icon: '🔥',
    color: '#EF4444'
  },
  {
    id: 'mindful',
    name: 'Mindfulness Master',
    description: 'Completed 5 breathing sessions',
    icon: '🧘‍♀️',
    color: '#8B5CF6'
  },
  {
    id: 'flexible',
    name: 'Flexibility Champion',
    description: 'Completed 5 yoga sessions',
    icon: '🤸‍♂️',
    color: '#EC4899'
  },
  {
    id: 'dreamer',
    name: 'Dream Walker',
    description: 'Completed 5 visualization sessions',
    icon: '🌅',
    color: '#06B6D4'
  }
];

// Motivational messages based on improvement
const getMotivationalMessage = (improvement) => {
  if (improvement >= 3) {
    return {
      title: "Outstanding Progress! 🌟",
      message: "You've made incredible strides in reducing your stress. This is exactly the kind of self-care that transforms lives!",
      color: "#10B981"
    };
  } else if (improvement >= 2) {
    return {
      title: "Great Work! 🎉",
      message: "You've significantly reduced your stress level. Keep up this wonderful momentum!",
      color: "#F59E0B"
    };
  } else if (improvement >= 1) {
    return {
      title: "Nice Progress! 👍",
      message: "Every small step counts. You're building a healthier relationship with stress.",
      color: "#06B6D4"
    };
  } else if (improvement === 0) {
    return {
      title: "Maintaining Balance 🎯",
      message: "Consistency is key. You're maintaining your calm state beautifully.",
      color: "#8B5CF6"
    };
  } else {
    return {
      title: "Every Journey Counts 💙",
      message: "Some days are harder than others, and that's perfectly okay. You showed up, and that matters.",
      color: "#6B7280"
    };
  }
};

const ReflectionComponent = ({ 
  stressBefore, 
  journeyType, 
  journeyDuration, 
  onSave, 
  onReturnHome,
  userStats = {} // Previous stats for badge calculations
}) => {
  const [stressAfter, setStressAfter] = useState(stressBefore);
  const [showFeedback, setShowFeedback] = useState(false);
  const [earnedBadges, setEarnedBadges] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const improvement = stressBefore - stressAfter;
  const motivationalMessage = getMotivationalMessage(improvement);

  // Calculate earned badges
  useEffect(() => {
    const newBadges = [];
    
    // First journey badge
    if (!userStats.hasCompletedJourney) {
      newBadges.push(badges.find(b => b.id === 'first-journey'));
    }
    
    // Stress reducer badge
    if (improvement >= 2) {
      newBadges.push(badges.find(b => b.id === 'stress-reducer'));
    }
    
    // Streak badge (would need to be calculated from user's history)
    if (userStats.currentStreak === 2) { // They'll have 3 after this session
      newBadges.push(badges.find(b => b.id === 'consistent'));
    }
    
    // Journey-specific badges
    const journeyCount = userStats.journeyCounts || { breath: 0, yoga: 0, visualization: 0 };
    
    if (journeyType === 'breath' && journeyCount.breath === 4) {
      newBadges.push(badges.find(b => b.id === 'mindful'));
    } else if (journeyType === 'yoga' && journeyCount.yoga === 4) {
      newBadges.push(badges.find(b => b.id === 'flexible'));
    } else if (journeyType === 'visualization' && journeyCount.visualization === 4) {
      newBadges.push(badges.find(b => b.id === 'dreamer'));
    }
    
    setEarnedBadges(newBadges.filter(Boolean));
  }, [improvement, userStats, journeyType]);

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    const sessionData = {
      stressBefore,
      stressAfter,
      improvement,
      journeyType,
      journeyDuration,
      timestamp: Date.now(),
      earnedBadges: earnedBadges.map(b => b.id)
    };

    try {
      await onSave(sessionData);
      setSubmitted(true);
      setShowFeedback(true);
    } catch (error) {
      console.error('Failed to save session:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getRatingColor = (rating) => {
    if (rating <= 2) return '#10B981'; // Green
    if (rating <= 3) return '#F59E0B'; // Amber
    return '#EF4444'; // Red
  };

  const getRatingLabel = (rating) => {
    if (rating === 1) return 'Very Calm';
    if (rating === 2) return 'Calm';
    if (rating === 3) return 'Neutral';
    if (rating === 4) return 'Stressed';
    return 'Very Stressed';
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div
      className="min-h-screen flex flex-col items-center justify-center p-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="w-full max-w-2xl space-y-8">
        {/* Header */}
        <motion.div className="text-center" variants={itemVariants}>
          <h1 className="text-3xl md:text-4xl font-bold mb-3" style={{ color: 'var(--primary-text)' }}>
            How are you feeling now?
          </h1>
          <p className="text-lg opacity-80" style={{ color: 'var(--secondary-text)' }}>
            Take a moment to reflect on your {journeyType === 'breath' ? 'mindful breathing' : journeyType === 'yoga' ? 'desk yoga' : 'visualization'} journey
          </p>
        </motion.div>

        {/* Before/After Comparison */}
        <motion.div
          className="grid md:grid-cols-2 gap-6"
          variants={itemVariants}
        >
          {/* Before */}
          <div className="rounded-2xl p-6 border bg-opacity-50" style={{ 
            background: 'var(--white)', 
            borderColor: 'var(--light-gray)'
          }}>
            <div className="text-center">
              <div className="text-sm font-medium mb-2 opacity-70" style={{ color: 'var(--secondary-text)' }}>
                Before
              </div>
              <div 
                className="text-4xl font-bold mb-2"
                style={{ color: getRatingColor(stressBefore) }}
              >
                {stressBefore}
              </div>
              <div className="text-sm" style={{ color: 'var(--secondary-text)' }}>
                {getRatingLabel(stressBefore)}
              </div>
            </div>
          </div>

          {/* After */}
          <div className="rounded-2xl p-6 border bg-opacity-50" style={{ 
            background: 'var(--white)', 
            borderColor: 'var(--light-gray)'
          }}>
            <div className="text-center">
              <div className="text-sm font-medium mb-4 opacity-70" style={{ color: 'var(--secondary-text)' }}>
                After
              </div>
              
              {!submitted ? (
                <div className="space-y-4">
                  <div 
                    className="text-4xl font-bold mb-2"
                    style={{ color: getRatingColor(stressAfter) }}
                  >
                    {stressAfter}
                  </div>
                  
                  <input
                    type="range"
                    min="1"
                    max="5"
                    value={stressAfter}
                    onChange={(e) => setStressAfter(Number(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    style={{
                      background: `linear-gradient(to right, #10B981 0%, #10B981 ${(stressAfter-1)*25}%, #e5e7eb ${(stressAfter-1)*25}%, #e5e7eb 100%)`
                    }}
                  />
                  
                  <div className="text-sm" style={{ color: 'var(--secondary-text)' }}>
                    {getRatingLabel(stressAfter)}
                  </div>
                </div>
              ) : (
                <div>
                  <div 
                    className="text-4xl font-bold mb-2"
                    style={{ color: getRatingColor(stressAfter) }}
                  >
                    {stressAfter}
                  </div>
                  <div className="text-sm" style={{ color: 'var(--secondary-text)' }}>
                    {getRatingLabel(stressAfter)}
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Progress Indicator */}
        <AnimatePresence>
          {submitted && (
            <motion.div
              className="text-center p-6 rounded-2xl"
              style={{ 
                background: `${motivationalMessage.color}15`,
                border: `2px solid ${motivationalMessage.color}40`
              }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              variants={itemVariants}
            >
              <div className="flex items-center justify-center mb-4">
                {improvement > 0 ? (
                  <div className="flex items-center space-x-2">
                    <div className="text-2xl">📉</div>
                    <div className="text-lg font-semibold" style={{ color: motivationalMessage.color }}>
                      -{improvement} stress level{improvement > 1 ? 's' : ''}
                    </div>
                  </div>
                ) : improvement === 0 ? (
                  <div className="flex items-center space-x-2">
                    <div className="text-2xl">🎯</div>
                    <div className="text-lg font-semibold" style={{ color: motivationalMessage.color }}>
                      Maintained balance
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center space-x-2">
                    <div className="text-2xl">💙</div>
                    <div className="text-lg font-semibold" style={{ color: motivationalMessage.color }}>
                      Self-care completed
                    </div>
                  </div>
                )}
              </div>
              
              <h3 className="text-xl font-bold mb-2" style={{ color: motivationalMessage.color }}>
                {motivationalMessage.title}
              </h3>
              <p className="text-sm opacity-90" style={{ color: 'var(--secondary-text)' }}>
                {motivationalMessage.message}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Earned Badges */}
        <AnimatePresence>
          {submitted && earnedBadges.length > 0 && (
            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <h3 className="text-xl font-bold mb-4" style={{ color: 'var(--primary-text)' }}>
                🎉 Badges Earned!
              </h3>
              <div className="flex flex-wrap justify-center gap-4">
                {earnedBadges.map((badge, index) => (
                  <motion.div
                    key={badge.id}
                    className="flex flex-col items-center p-4 rounded-2xl border shadow-sm min-w-[120px]"
                    style={{ 
                      background: 'var(--white)',
                      borderColor: badge.color + '40'
                    }}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: 0.7 + index * 0.1 }}
                  >
                    <div className="text-3xl mb-2">{badge.icon}</div>
                    <div className="text-sm font-semibold mb-1" style={{ color: badge.color }}>
                      {badge.name}
                    </div>
                    <div className="text-xs text-center opacity-70" style={{ color: 'var(--secondary-text)' }}>
                      {badge.description}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Action Buttons */}
        <motion.div className="flex flex-col sm:flex-row gap-4" variants={itemVariants}>
          {!submitted ? (
            <motion.button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="flex-1 py-4 px-6 rounded-2xl font-semibold text-white shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ background: 'var(--trustworthy-blue)' }}
              whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
              whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
            >
              {isSubmitting ? (
                <div className="flex items-center justify-center">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                  Saving...
                </div>
              ) : (
                <div className="flex items-center justify-center">
                  <CheckCircle size={20} className="mr-2" />
                  Complete Reflection
                </div>
              )}
            </motion.button>
          ) : (
            <motion.button
              onClick={onReturnHome}
              className="flex-1 py-4 px-6 rounded-2xl font-semibold text-white shadow-lg"
              style={{ background: 'linear-gradient(135deg, var(--trustworthy-blue), var(--optimistic-amber))' }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              <div className="flex items-center justify-center">
                <Home size={20} className="mr-2" />
                Return to Retreat Menu
              </div>
            </motion.button>
          )}
        </motion.div>

        {/* Journey Summary */}
        {submitted && (
          <motion.div
            className="text-center text-sm opacity-70 space-y-2"
            style={{ color: 'var(--secondary-text)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            <p>
              Session completed • {Math.floor(journeyDuration / 60)}min {journeyDuration % 60}s • 
              {journeyType === 'breath' ? ' Mindful Breathing' : journeyType === 'yoga' ? ' Desk Yoga' : ' Guided Visualization'}
            </p>
            <p>
              Your progress has been saved and will help track your wellness journey 📈
            </p>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default ReflectionComponent;