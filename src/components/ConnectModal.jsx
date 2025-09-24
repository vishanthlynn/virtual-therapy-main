import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const ConnectModal = ({ therapist, action, isOpen, onClose }) => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1: greeting, 2: consent, 3: confirmation
  const [consents, setConsents] = useState({
    basicInfo: false,
    moodLogs: false,
    journalEntries: false,
    progressData: false,
    activityData: false
  });
  const [isProcessing, setIsProcessing] = useState(false);

  const consentOptions = [
    {
      id: 'basicInfo',
      title: 'Basic Profile Information',
      description: 'Share your name, age, and general preferences to help personalize your session.',
      icon: '👤',
      recommended: true
    },
    {
      id: 'moodLogs',
      title: 'Daily Mood Tracking',
      description: 'Share your recent mood patterns and emotional check-ins to provide context.',
      icon: '📊',
      recommended: true
    },
    {
      id: 'journalEntries',
      title: 'Journal Entries (Optional)',
      description: 'Share selected journal entries that might be relevant to your therapy goals.',
      icon: '📖',
      recommended: false
    },
    {
      id: 'progressData',
      title: 'Progress Metrics',
      description: 'Share your wellness streaks and goal completion data.',
      icon: '📈',
      recommended: true
    },
    {
      id: 'activityData',
      title: 'App Activity Summary',
      description: 'Share which features you use most and your engagement patterns.',
      icon: '⚡',
      recommended: false
    }
  ];

  const handleConsentChange = (consentId, value) => {
    setConsents(prev => ({
      ...prev,
      [consentId]: value
    }));
  };

  const handleSelectAll = () => {
    const allSelected = Object.values(consents).every(Boolean);
    const newValue = !allSelected;
    
    setConsents(Object.keys(consents).reduce((acc, key) => ({
      ...acc,
      [key]: newValue
    }), {}));
  };

  const handleContinue = async () => {
    if (step === 1) {
      setStep(2);
    } else if (step === 2) {
      setIsProcessing(true);
      
      // Simulate processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setStep(3);
      setIsProcessing(false);
      
      // Auto-proceed to session room after confirmation
      setTimeout(() => {
        navigate(`/session/${therapist.id}`, { 
          state: { 
            therapist, 
            consents,
            action 
          }
        });
      }, 2000);
    }
  };

  const getActionTitle = () => {
    switch (action) {
      case 'book-session':
        return 'Book Private Session';
      case 'join-community':
        return 'Join Community';
      case 'join-activity':
        return 'Join Group Activity';
      default:
        return 'Connect';
    }
  };

  const getActionDescription = () => {
    switch (action) {
      case 'book-session':
        return 'You\'re about to enter a private, secure session room where you can have a one-on-one conversation.';
      case 'join-community':
        return 'You\'re about to join the community space where you can connect with others on similar journeys.';
      case 'join-activity':
        return 'You\'re about to join a group activity designed to support your wellness journey.';
      default:
        return 'You\'re about to connect with this therapist.';
    }
  };

  const selectedCount = Object.values(consents).filter(Boolean).length;
  const canContinue = step === 1 || selectedCount > 0;

  if (!isOpen || !therapist) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-orange-500 to-amber-500 text-white p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">{getActionTitle()}</h2>
                <p className="text-white/90 mt-1">with {therapist.name}</p>
              </div>
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="text-white/80 hover:text-white text-2xl"
              >
                ×
              </motion.button>
            </div>
          </div>

          {/* Progress Indicator */}
          <div className="bg-gray-50 px-6 py-3">
            <div className="flex items-center justify-center space-x-4">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    step >= s ? 'bg-orange-500 text-white' : 'bg-gray-200 text-gray-500'
                  }`}>
                    {s < step ? '✓' : s}
                  </div>
                  {s < 3 && (
                    <div className={`w-12 h-1 mx-2 ${
                      step > s ? 'bg-orange-500' : 'bg-gray-200'
                    }`} />
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-center mt-2">
              <span className="text-sm text-gray-600">
                {step === 1 ? 'Welcome' : step === 2 ? 'Privacy Settings' : 'Ready to Connect'}
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 max-h-[calc(90vh-200px)] overflow-y-auto">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="text-center"
                >
                  {/* Therapist Avatar */}
                  <div className="mb-6">
                    {therapist.avatar ? (
                      <img
                        src={therapist.avatar}
                        alt={therapist.name}
                        className="w-24 h-24 rounded-full mx-auto border-4 border-orange-100 shadow-lg"
                      />
                    ) : (
                      <div className="w-24 h-24 rounded-full bg-gradient-to-br from-orange-200 to-amber-300 border-4 border-orange-100 shadow-lg mx-auto flex items-center justify-center">
                        <span className="text-orange-700 font-bold text-2xl">
                          {therapist.name.charAt(0)}
                        </span>
                      </div>
                    )}
                  </div>

                  <h3 className="text-2xl font-bold text-gray-800 mb-4">
                    Hello! I'm {therapist.name}
                  </h3>
                  
                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 mb-6">
                    <p className="text-gray-700 leading-relaxed mb-4">
                      {getActionDescription()}
                    </p>
                    <p className="text-gray-700 leading-relaxed italic">
                      "I'm honored to be part of your wellness journey. In our next step, you'll have the opportunity to choose what information you'd like to share with me to make our time together as helpful as possible."
                    </p>
                  </div>

                  {/* Key Benefits */}
                  <div className="grid md:grid-cols-3 gap-4 mb-6">
                    <div className="bg-green-50 rounded-xl p-4 text-center border border-green-100">
                      <div className="text-2xl mb-2">🔒</div>
                      <h4 className="font-semibold text-gray-800 mb-1">Secure & Private</h4>
                      <p className="text-sm text-gray-600">Your data is encrypted and protected</p>
                    </div>
                    <div className="bg-purple-50 rounded-xl p-4 text-center border border-purple-100">
                      <div className="text-2xl mb-2">🎯</div>
                      <h4 className="font-semibold text-gray-800 mb-1">Personalized</h4>
                      <p className="text-sm text-gray-600">Tailored to your specific needs</p>
                    </div>
                    <div className="bg-yellow-50 rounded-xl p-4 text-center border border-yellow-100">
                      <div className="text-2xl mb-2">💫</div>
                      <h4 className="font-semibold text-gray-800 mb-1">Your Choice</h4>
                      <p className="text-sm text-gray-600">You control what to share</p>
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">
                      Privacy & Data Sharing
                    </h3>
                    <p className="text-gray-600">
                      Choose what information you'd like to share. You can change these settings anytime.
                    </p>
                  </div>

                  {/* Select All Toggle */}
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl mb-6">
                    <div>
                      <h4 className="font-semibold text-gray-800">Select All</h4>
                      <p className="text-sm text-gray-600">Share all available information</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        className="sr-only peer"
                        checked={Object.values(consents).every(Boolean)}
                        onChange={handleSelectAll}
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-orange-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-500"></div>
                    </label>
                  </div>

                  {/* Individual Consent Options */}
                  <div className="space-y-4">
                    {consentOptions.map((option) => (
                      <motion.div
                        key={option.id}
                        whileHover={{ scale: 1.01 }}
                        className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                          consents[option.id]
                            ? 'border-orange-200 bg-orange-50'
                            : 'border-gray-200 bg-white hover:border-gray-300'
                        }`}
                      >
                        <div className="flex items-start">
                          <div className="flex items-center h-5">
                            <input
                              type="checkbox"
                              checked={consents[option.id]}
                              onChange={(e) => handleConsentChange(option.id, e.target.checked)}
                              className="w-4 h-4 text-orange-600 bg-gray-100 border-gray-300 rounded focus:ring-orange-500 focus:ring-2"
                            />
                          </div>
                          <div className="ml-3 flex-1">
                            <div className="flex items-center">
                              <span className="text-lg mr-2">{option.icon}</span>
                              <h4 className="font-semibold text-gray-800">{option.title}</h4>
                              {option.recommended && (
                                <span className="ml-2 px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full font-medium">
                                  Recommended
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-gray-600 mt-1">{option.description}</p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Summary */}
                  {selectedCount > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-100"
                    >
                      <p className="text-sm text-blue-800">
                        <span className="font-medium">Selected:</span> {selectedCount} of {consentOptions.length} data types will be shared.
                      </p>
                    </motion.div>
                  )}
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="text-center"
                >
                  <div className="mb-6">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                      className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4"
                    >
                      <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </motion.div>
                    
                    <h3 className="text-2xl font-bold text-gray-800 mb-4">
                      All Set!
                    </h3>
                    
                    <p className="text-gray-600 mb-6">
                      Your privacy preferences have been saved. You'll be redirected to your session room shortly.
                    </p>
                    
                    <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-100">
                      <h4 className="font-semibold text-gray-800 mb-2">Ready to Begin</h4>
                      <p className="text-sm text-gray-700">
                        {therapist.name} will have access to the information you've chosen to share, 
                        helping create a more personalized and effective session.
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Footer */}
          <div className="bg-gray-50 px-6 py-4 flex items-center justify-between">
            {step > 1 && step < 3 ? (
              <button
                onClick={() => setStep(step - 1)}
                className="flex items-center text-gray-600 hover:text-gray-800 font-medium"
              >
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back
              </button>
            ) : (
              <div />
            )}

            {step < 3 && (
              <motion.button
                whileHover={{ scale: canContinue ? 1.02 : 1 }}
                whileTap={{ scale: canContinue ? 0.98 : 1 }}
                onClick={handleContinue}
                disabled={!canContinue || isProcessing}
                className={`px-6 py-2 rounded-xl font-semibold transition-all duration-200 flex items-center ${
                  canContinue && !isProcessing
                    ? 'bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white shadow-md'
                    : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                }`}
              >
                {isProcessing ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"
                    />
                    Processing...
                  </>
                ) : (
                  <>
                    {step === 1 ? 'Continue' : 'Start Session'}
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </>
                )}
              </motion.button>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ConnectModal;