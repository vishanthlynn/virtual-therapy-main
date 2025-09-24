import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { THERAPIST_DATA } from '../data/therapists';

const GroupActivitiesPage = () => {
  const { therapistId } = useParams();
  const navigate = useNavigate();
  const [therapist, setTherapist] = useState(null);
  const [joinedActivities, setJoinedActivities] = useState(new Set());
  const [joiningActivity, setJoiningActivity] = useState(null);

  useEffect(() => {
    const found = THERAPIST_DATA.find(t => t.id === therapistId);
    setTherapist(found);
    
    if (!found) {
      navigate('/therapists');
    }
  }, [therapistId, navigate]);

  const handleJoinActivity = async (activityId) => {
    setJoiningActivity(activityId);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setJoinedActivities(prev => new Set([...prev, activityId]));
    setJoiningActivity(null);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getActivityIcon = (type) => {
    const icons = {
      'Group Session': '👥',
      'Workshop': '🎓',
      'Support Group': '💕',
      'Educational Session': '📚',
      'default': '📅'
    };
    return icons[type] || icons.default;
  };

  if (!therapist) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-16 h-16 border-4 border-orange-300 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-600">Loading activities...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate(`/therapy/${therapistId}`)}
            className="flex items-center text-gray-600 hover:text-gray-800 mb-4"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to {therapist.name}'s Profile
          </motion.button>

          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-gradient-to-br from-emerald-200 to-teal-300 rounded-full flex items-center justify-center">
              <span className="text-emerald-700 font-bold text-xl">{therapist.name.charAt(0)}</span>
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Group Activities</h1>
              <p className="text-gray-600">Led by {therapist.name}</p>
              <div className="flex items-center mt-2 text-sm text-gray-500">
                <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                </svg>
                {therapist.upcomingActivities?.length || 0} upcoming activities
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {therapist.upcomingActivities && therapist.upcomingActivities.length > 0 ? (
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {therapist.upcomingActivities.map((activity, index) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="bg-white rounded-3xl shadow-xl overflow-hidden"
              >
                {/* Activity Header */}
                <div className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-3xl">{getActivityIcon(activity.type)}</div>
                    <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-medium">
                      {activity.type}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{activity.title}</h3>
                  <p className="text-emerald-100 text-sm">
                    {activity.duration} minutes • {activity.spotsAvailable} spots available
                  </p>
                </div>

                {/* Activity Content */}
                <div className="p-6">
                  <div className="mb-6">
                    <div className="flex items-center text-gray-600 mb-2">
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <span className="text-sm font-medium">
                        {formatDate(activity.date)}
                      </span>
                    </div>
                    
                    <div className="flex items-center text-gray-600 mb-4">
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.196-2.121M12 20h-5v-2a3 3 0 015.196-2.121M13 7a4 4 0 11-8 0 4 4 0 018 0zM9 14a6 6 0 00-6 6v2h6v-2z" />
                      </svg>
                      <span className="text-sm">
                        {activity.spots - activity.spotsAvailable} / {activity.spots} participants
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
                      <div 
                        className="bg-gradient-to-r from-emerald-400 to-teal-400 h-2 rounded-full transition-all duration-300"
                        style={{ 
                          width: `${((activity.spots - activity.spotsAvailable) / activity.spots) * 100}%` 
                        }}
                      />
                    </div>
                  </div>

                  {/* Join Button */}
                  <AnimatePresence mode="wait">
                    {joinedActivities.has(activity.id) ? (
                      <motion.div
                        key="joined"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-green-50 border border-green-200 rounded-xl p-4 text-center"
                      >
                        <div className="text-green-600 text-2xl mb-2">✓</div>
                        <p className="text-green-800 font-semibold mb-1">You're In!</p>
                        <p className="text-green-600 text-sm">
                          You'll receive a reminder before the session starts.
                        </p>
                      </motion.div>
                    ) : (
                      <motion.button
                        key="join-button"
                        whileHover={{ scale: 1.02, y: -1 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleJoinActivity(activity.id)}
                        disabled={joiningActivity === activity.id || activity.spotsAvailable === 0}
                        className={`w-full py-3 px-6 rounded-xl font-semibold transition-all duration-200 flex items-center justify-center ${
                          activity.spotsAvailable === 0
                            ? 'bg-gray-100 text-gray-500 cursor-not-allowed'
                            : joiningActivity === activity.id
                            ? 'bg-emerald-400 text-white cursor-not-allowed'
                            : 'bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white shadow-lg'
                        }`}
                      >
                        {joiningActivity === activity.id ? (
                          <>
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                              className="w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-2"
                            />
                            Joining...
                          </>
                        ) : activity.spotsAvailable === 0 ? (
                          'Session Full'
                        ) : (
                          <>
                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                            </svg>
                            Join Activity
                          </>
                        )}
                      </motion.button>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-6">📅</div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">No Activities Scheduled</h3>
            <p className="text-gray-600 max-w-md mx-auto mb-8">
              {therapist.name} hasn't scheduled any group activities yet. Check back soon for upcoming sessions.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate(`/therapy/${therapistId}`)}
              className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold py-3 px-6 rounded-xl shadow-lg"
            >
              Back to Profile
            </motion.button>
          </div>
        )}

        {/* Information Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-12 bg-white/60 backdrop-blur-sm rounded-3xl p-8 border border-white/20"
        >
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-3xl mb-3">🎯</div>
              <h4 className="font-semibold text-gray-800 mb-2">Focused Learning</h4>
              <p className="text-gray-600 text-sm">
                Each session is designed with specific goals and outcomes in mind.
              </p>
            </div>
            
            <div className="text-center">
              <div className="text-3xl mb-3">🤝</div>
              <h4 className="font-semibold text-gray-800 mb-2">Peer Support</h4>
              <p className="text-gray-600 text-sm">
                Connect with others who understand your journey and experiences.
              </p>
            </div>
            
            <div className="text-center">
              <div className="text-3xl mb-3">💡</div>
              <h4 className="font-semibold text-gray-800 mb-2">Practical Skills</h4>
              <p className="text-gray-600 text-sm">
                Learn tools and techniques you can use in your daily life.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default GroupActivitiesPage;