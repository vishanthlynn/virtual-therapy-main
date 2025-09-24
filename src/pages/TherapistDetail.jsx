import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { THERAPIST_DATA } from '../data/therapists';
import ConnectModal from '../components/ConnectModal';

const TherapistDetail = () => {
  const { therapistId } = useParams();
  const navigate = useNavigate();
  const [therapist, setTherapist] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [showConnectModal, setShowConnectModal] = useState(false);
  const [selectedAction, setSelectedAction] = useState(null);

  useEffect(() => {
    const found = THERAPIST_DATA.find(t => t.id === therapistId);
    setTherapist(found);
    
    if (!found) {
      // Redirect to therapists page if not found
      navigate('/therapists');
    }
  }, [therapistId, navigate]);

  const handleActionClick = (action) => {
    setSelectedAction(action);
    setShowConnectModal(true);
  };

  const formatTime = (timeString) => {
    return new Date(`2000-01-01 ${timeString}`).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  if (!therapist) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-16 h-16 border-4 border-orange-300 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-600">Loading therapist profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 text-white relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute inset-0">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full opacity-10"
              style={{
                background: 'radial-gradient(circle, white 0%, transparent 70%)',
                width: `${80 + i * 40}px`,
                height: `${80 + i * 40}px`,
                left: `${10 + i * 12}%`,
                top: `${5 + i * 8}%`,
                animation: `float ${8 + i * 2}s ease-in-out infinite`,
                animationDelay: `${i * 0.5}s`
              }}
            />
          ))}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-16">
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => navigate('/therapists')}
            className="flex items-center text-white/80 hover:text-white mb-8 transition-colors duration-200"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Therapists
          </motion.button>

          <div className="grid lg:grid-cols-3 gap-8 items-center">
            {/* Therapist Info */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <div className="flex items-center mb-4">
                  <h1 className="text-4xl md:text-5xl font-bold mr-4">
                    {therapist.name}
                  </h1>
                  {therapist.verified && (
                    <div className="flex items-center bg-white/20 backdrop-blur-sm rounded-full px-3 py-1">
                      <svg className="w-5 h-5 mr-1 text-emerald-200" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-sm font-medium">Verified</span>
                    </div>
                  )}
                </div>
                
                <p className="text-xl md:text-2xl text-white/90 mb-2">{therapist.title}</p>
                <p className="text-lg text-white/80 mb-6">{therapist.specialty}</p>
                
                <div className="flex items-center space-x-6">
                  {therapist.rating && (
                    <div className="flex items-center">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <svg
                            key={i}
                            className={`w-5 h-5 ${i < Math.floor(therapist.rating) ? 'text-yellow-300' : 'text-white/30'}`}
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                      <span className="ml-2 text-white/90 font-medium">
                        {therapist.rating} ({therapist.reviewCount} reviews)
                      </span>
                    </div>
                  )}
                  
                  <div className="flex items-center text-white/80">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {therapist.experience} years experience
                  </div>
                  
                  <div className="flex items-center">
                    <div className={`w-3 h-3 rounded-full mr-2 ${therapist.isOnline ? 'bg-green-400' : 'bg-gray-400'}`}></div>
                    <span className="text-white/80">
                      {therapist.isOnline ? 'Online now' : `Available ${therapist.nextAvailable}`}
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Avatar/Photo */}
            <div className="lg:col-span-1 flex justify-center lg:justify-end">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="relative"
              >
                {therapist.avatar ? (
                  <img
                    src={therapist.avatar}
                    alt={therapist.name}
                    className="w-48 h-48 rounded-full object-cover border-4 border-white/20 shadow-2xl"
                  />
                ) : (
                  <div className="w-48 h-48 rounded-full bg-gradient-to-br from-white/20 to-white/10 border-4 border-white/20 shadow-2xl flex items-center justify-center">
                    <span className="text-6xl font-bold text-white">
                      {therapist.name.charAt(0)}
                    </span>
                  </div>
                )}
                
                {therapist.isOnline && (
                  <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-green-400 rounded-full border-4 border-white flex items-center justify-center">
                    <div className="w-4 h-4 bg-white rounded-full animate-pulse" />
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons Section */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="grid md:grid-cols-3 gap-6"
          >
            {/* Join Community */}
            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate(`/community/${therapist.id}`)}
              className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white rounded-2xl p-6 shadow-lg transition-all duration-200 text-left"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.196-2.121M12 20h-5v-2a3 3 0 015.196-2.121M13 7a4 4 0 11-8 0 4 4 0 018 0zM9 14a6 6 0 00-6 6v2h6v-2z" />
                  </svg>
                </div>
                <div className="text-2xl">👥</div>
              </div>
              <h3 className="text-xl font-bold mb-2">Join Community</h3>
              <p className="text-white/80 mb-4">{therapist.communityDescription}</p>
              <div className="flex items-center text-sm text-white/70">
                <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {therapist.communityMembers} active members
              </div>
            </motion.button>

            {/* Group Activities */}
            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate(`/activities/${therapist.id}`)}
              className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white rounded-2xl p-6 shadow-lg transition-all duration-200 text-left"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="text-2xl">🗓️</div>
              </div>
              <h3 className="text-xl font-bold mb-2">Group Activities</h3>
              <p className="text-white/80 mb-4">Join workshops and group sessions</p>
              <div className="flex items-center text-sm text-white/70">
                <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                  <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                </svg>
                {therapist.upcomingActivities?.length || 0} upcoming events
              </div>
            </motion.button>

            {/* Book Session */}
            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleActionClick('book-session')}
              className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white rounded-2xl p-6 shadow-lg transition-all duration-200 text-left"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="text-2xl">💬</div>
              </div>
              <h3 className="text-xl font-bold mb-2">Book Private Session</h3>
              <p className="text-white/80 mb-4">One-on-one therapy session</p>
              <div className="flex items-center text-sm text-white/70">
                <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                </svg>
                ${therapist.priceRange?.min}-${therapist.priceRange?.max} per session
              </div>
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Tab Navigation */}
        <div className="flex space-x-1 bg-white rounded-2xl p-2 shadow-lg mb-8">
          {[
            { id: 'overview', label: 'Overview', icon: '👤' },
            { id: 'approach', label: 'Approach', icon: '🎯' },
            { id: 'credentials', label: 'Credentials', icon: '🎓' },
            { id: 'availability', label: 'Availability', icon: '📅' },
            { id: 'reviews', label: 'Reviews', icon: '⭐' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center py-3 px-4 rounded-xl font-medium transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-md'
                  : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
              }`}
            >
              <span className="mr-2">{tab.icon}</span>
              <span className="hidden md:inline">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-3xl p-8 shadow-xl"
          >
            {activeTab === 'overview' && (
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-6">About {therapist.name}</h2>
                <div className="prose prose-lg max-w-none">
                  <p className="text-gray-700 leading-relaxed mb-6">{therapist.bio}</p>
                  
                  <h3 className="text-2xl font-semibold text-gray-800 mb-4">Specializations</h3>
                  <div className="grid md:grid-cols-2 gap-4 mb-8">
                    {therapist.specializations?.map((spec, index) => (
                      <div key={index} className="flex items-center p-3 bg-orange-50 rounded-xl border border-orange-100">
                        <svg className="w-5 h-5 text-orange-600 mr-3" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span className="text-gray-700 font-medium">{spec}</span>
                      </div>
                    ))}
                  </div>

                  <h3 className="text-2xl font-semibold text-gray-800 mb-4">Languages</h3>
                  <div className="flex flex-wrap gap-3">
                    {therapist.languages?.map((lang, index) => (
                      <span key={index} className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full font-medium">
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'approach' && (
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-6">Therapeutic Approach</h2>
                <div className="prose prose-lg max-w-none">
                  <p className="text-gray-700 leading-relaxed mb-8 text-lg italic bg-gradient-to-r from-orange-50 to-amber-50 p-6 rounded-2xl border border-orange-100">
                    "{therapist.approach}"
                  </p>
                  
                  <h3 className="text-2xl font-semibold text-gray-800 mb-4">Session Types</h3>
                  <div className="grid md:grid-cols-3 gap-4">
                    {therapist.sessionTypes?.map((type, index) => (
                      <div key={index} className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-100 text-center">
                        <div className="text-2xl mb-2">
                          {type.includes('Individual') ? '👤' : 
                           type.includes('Group') ? '👥' : 
                           type.includes('Couples') ? '💕' : '🎯'}
                        </div>
                        <h4 className="font-semibold text-gray-800">{type}</h4>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'credentials' && (
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-6">Education & Credentials</h2>
                <div className="space-y-6">
                  {therapist.education?.map((edu, index) => (
                    <div key={index} className="flex items-start p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-100">
                      <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4 mt-1">
                        <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-800 text-lg">{edu}</h4>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'availability' && (
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-6">Available Hours</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {Object.entries(therapist.availableHours || {}).map(([day, times]) => (
                    <div key={day} className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border border-purple-100">
                      <h4 className="font-semibold text-gray-800 mb-3 capitalize">{day}</h4>
                      <div className="space-y-2">
                        {times.map((time, index) => (
                          <div key={index} className="flex items-center justify-between p-2 bg-white rounded-lg">
                            <span className="text-gray-700">{formatTime(time)}</span>
                            <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">
                              Available
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-6">Patient Reviews</h2>
                <div className="space-y-6">
                  {therapist.testimonials?.map((review) => (
                    <div key={review.id} className="p-6 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl border border-yellow-100">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <svg
                              key={i}
                              className={`w-5 h-5 ${i < review.rating ? 'text-yellow-500' : 'text-gray-300'}`}
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          ))}
                        </div>
                        <span className="text-gray-600 text-sm font-medium">{review.author}</span>
                      </div>
                      <p className="text-gray-700 leading-relaxed italic">"{review.text}"</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Connect Modal */}
      {showConnectModal && (
        <ConnectModal
          therapist={therapist}
          action={selectedAction}
          isOpen={showConnectModal}
          onClose={() => {
            setShowConnectModal(false);
            setSelectedAction(null);
          }}
        />
      )}
    </div>
  );
};

// Floating animation keyframes
const style = document.createElement('style');
style.textContent = `
  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-20px); }
  }
`;
document.head.appendChild(style);

export default TherapistDetail;