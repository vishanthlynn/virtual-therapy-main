import React, { useState, useEffect } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { THERAPIST_DATA } from '../data/therapists';

const SessionRoom = () => {
  const { therapistId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  
  const [therapist, setTherapist] = useState(null);
  const [consents, setConsents] = useState({});
  const [action, setAction] = useState('book-session');
  const [sessionStarted, setSessionStarted] = useState(false);

  useEffect(() => {
    const found = THERAPIST_DATA.find(t => t.id === therapistId);
    setTherapist(found);
    
    if (!found) {
      navigate('/therapists');
      return;
    }

    // Get data from navigation state if available
    if (location.state) {
      setConsents(location.state.consents || {});
      setAction(location.state.action || 'book-session');
    }

    // Auto-start session after a brief delay
    const timer = setTimeout(() => {
      setSessionStarted(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, [therapistId, location.state, navigate]);

  const sharedDataCount = Object.values(consents).filter(Boolean).length;

  if (!therapist) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-16 h-16 border-4 border-orange-300 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-600">Loading session...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate(`/therapy/${therapistId}`)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
              >
                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </motion.button>
              
              <div>
                <h1 className="text-xl font-semibold text-gray-800">Session with {therapist.name}</h1>
                <p className="text-sm text-gray-600">Private & Secure • End-to-End Encrypted</p>
              </div>
            </div>

            {/* Session Status */}
            <div className="flex items-center space-x-3">
              <div className="flex items-center text-sm text-green-600">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                Session Active
              </div>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="bg-red-100 hover:bg-red-200 text-red-700 px-4 py-2 rounded-lg font-medium transition-all duration-200"
                onClick={() => {
                  if (window.confirm('Are you sure you want to end this session?')) {
                    navigate(`/therapy/${therapistId}`);
                  }
                }}
              >
                End Session
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Session Area */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-3xl shadow-xl overflow-hidden"
            >
              {/* Video/Communication Area */}
              <div className="aspect-video bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center relative">
                {!sessionStarted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center"
                  >
                    <div className="w-24 h-24 bg-gradient-to-br from-orange-200 to-amber-300 rounded-full flex items-center justify-center mx-auto mb-6">
                      <span className="text-orange-700 font-bold text-3xl">
                        {therapist.name.charAt(0)}
                      </span>
                    </div>
                    <h3 className="text-2xl font-semibold text-gray-800 mb-2">
                      Connecting to {therapist.name}
                    </h3>
                    <p className="text-gray-600">Setting up your secure session...</p>
                    <div className="flex justify-center mt-4">
                      <div className="flex space-x-1">
                        {[...Array(3)].map((_, i) => (
                          <motion.div
                            key={i}
                            className="w-2 h-2 bg-orange-500 rounded-full"
                            animate={{
                              scale: [1, 1.5, 1],
                              opacity: [0.5, 1, 0.5],
                            }}
                            transition={{
                              duration: 1,
                              repeat: Infinity,
                              delay: i * 0.2,
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center"
                  >
                    <div className="w-32 h-32 bg-gradient-to-br from-orange-200 to-amber-300 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                      <span className="text-orange-700 font-bold text-4xl">
                        {therapist.name.charAt(0)}
                      </span>
                    </div>
                    <h3 className="text-3xl font-semibold text-gray-800 mb-2">
                      Connected to {therapist.name}
                    </h3>
                    <p className="text-gray-600 mb-6">Your secure session is now active</p>
                    
                    {/* Placeholder for video chat integration */}
                    <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mx-8">
                      <div className="text-blue-600 text-4xl mb-2">📹</div>
                      <p className="text-blue-800 font-medium mb-2">Video Chat Integration</p>
                      <p className="text-blue-600 text-sm">
                        In production, this would integrate with a secure video platform like Daily.co, Twilio, or similar service.
                      </p>
                    </div>
                  </motion.div>
                )}
                
                {/* Session Timer */}
                {sessionStarted && (
                  <div className="absolute top-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm font-medium">
                    Session: 00:02:45
                  </div>
                )}
              </div>

              {/* Session Controls */}
              {sessionStarted && (
                <div className="p-6 bg-gray-50 border-t">
                  <div className="flex items-center justify-center space-x-4">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-12 h-12 bg-gray-200 hover:bg-gray-300 rounded-full flex items-center justify-center transition-all duration-200"
                    >
                      <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                      </svg>
                    </motion.button>
                    
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-12 h-12 bg-gray-200 hover:bg-gray-300 rounded-full flex items-center justify-center transition-all duration-200"
                    >
                      <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                    </motion.button>
                    
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-12 h-12 bg-gray-200 hover:bg-gray-300 rounded-full flex items-center justify-center transition-all duration-200"
                    >
                      <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                      </svg>
                    </motion.button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Therapist Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="bg-white rounded-2xl p-6 shadow-lg"
            >
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-orange-200 to-amber-300 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-orange-700 font-bold text-2xl">
                    {therapist.name.charAt(0)}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-gray-800">{therapist.name}</h3>
                <p className="text-gray-600 text-sm">{therapist.title}</p>
                <div className="flex items-center justify-center mt-2 text-sm text-gray-500">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                  Online
                </div>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Specialty:</span>
                  <span className="text-gray-800 font-medium">{therapist.specialty}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Experience:</span>
                  <span className="text-gray-800 font-medium">{therapist.experience} years</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Rating:</span>
                  <span className="text-gray-800 font-medium">⭐ {therapist.rating}</span>
                </div>
              </div>
            </motion.div>

            {/* Shared Data Summary */}
            {sharedDataCount > 0 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="bg-blue-50 border border-blue-200 rounded-2xl p-6"
              >
                <h4 className="text-lg font-semibold text-blue-800 mb-3">Shared Information</h4>
                <p className="text-blue-600 text-sm mb-4">
                  You've shared {sharedDataCount} data type{sharedDataCount !== 1 ? 's' : ''} to help personalize this session.
                </p>
                
                <div className="space-y-2">
                  {Object.entries(consents).filter(([key, value]) => value).map(([key]) => (
                    <div key={key} className="flex items-center text-sm">
                      <svg className="w-4 h-4 text-blue-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-blue-800 capitalize">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Session Notes */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="bg-white rounded-2xl p-6 shadow-lg"
            >
              <h4 className="text-lg font-semibold text-gray-800 mb-3">Session Notes</h4>
              <textarea
                placeholder="Take private notes during your session..."
                className="w-full h-32 p-3 border border-gray-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-orange-300 focus:border-transparent"
              />
              <div className="mt-3 flex justify-between items-center text-xs text-gray-500">
                <span>Private to you</span>
                <span>Auto-saved</span>
              </div>
            </motion.div>

            {/* Emergency Support */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="bg-red-50 border border-red-200 rounded-2xl p-6"
            >
              <h4 className="text-lg font-semibold text-red-800 mb-2">Emergency Support</h4>
              <p className="text-red-600 text-sm mb-3">
                If you're experiencing a crisis, please reach out for immediate help.
              </p>
              <button className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200">
                Crisis Hotline: 988
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SessionRoom;