import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const TherapistCard = ({ 
  therapist, 
  onConnect 
}) => {
  const navigate = useNavigate();

  const handleViewProfile = () => {
    navigate(`/therapy/${therapist.id}`);
  };

  const cardVariants = {
    idle: {
      y: 0,
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
      transition: { duration: 0.3, ease: 'easeOut' }
    },
    hover: {
      y: -8,
      boxShadow: '0 12px 32px rgba(0, 0, 0, 0.12)',
      transition: { duration: 0.3, ease: 'easeOut' }
    }
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="idle"
      whileHover="hover"
      className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 border border-orange-100 cursor-pointer group relative overflow-hidden"
      onClick={handleViewProfile}
    >
      {/* Subtle background pattern */}
      <div className="absolute top-0 right-0 w-32 h-32 opacity-5">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="50" cy="50" r="40" fill="currentColor" className="text-orange-400" />
        </svg>
      </div>

      {/* Header with name and verification */}
      <div className="flex items-start justify-between mb-3 relative z-10">
        <div>
          <h3 className="text-xl font-bold text-slate-800 mb-1 group-hover:text-orange-700 transition-colors duration-300">
            {therapist.name}
          </h3>
          <div className="flex items-center gap-2">
            {therapist.verified && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700 border border-emerald-200"
              >
                <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Verified
              </motion.span>
            )}
            {therapist.rating && (
              <div className="flex items-center text-amber-600">
                <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span className="text-sm font-medium">{therapist.rating}</span>
              </div>
            )}
          </div>
        </div>

        {/* Avatar */}
        <div className="relative">
          {therapist.avatar ? (
            <img 
              src={therapist.avatar} 
              alt={therapist.name}
              className="w-14 h-14 rounded-full border-3 border-white shadow-md object-cover"
            />
          ) : (
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-orange-200 to-amber-300 border-3 border-white shadow-md flex items-center justify-center">
              <span className="text-orange-700 font-bold text-lg">
                {therapist.name.charAt(0)}
              </span>
            </div>
          )}
          
          {/* Online indicator */}
          {therapist.isOnline && (
            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-400 rounded-full border-2 border-white">
              <div className="w-full h-full bg-emerald-400 rounded-full animate-pulse" />
            </div>
          )}
        </div>
      </div>

      {/* Specialty */}
      <div className="mb-4 relative z-10">
        <p className="text-orange-700 font-medium mb-1">{therapist.specialty}</p>
        {therapist.subSpecialties && (
          <p className="text-slate-600 text-sm">
            {therapist.subSpecialties.join(' • ')}
          </p>
        )}
      </div>

      {/* Languages */}
      {therapist.languages && therapist.languages.length > 0 && (
        <div className="mb-4 relative z-10">
          <div className="flex flex-wrap gap-2">
            {therapist.languages.map((language, index) => (
              <span 
                key={index}
                className="text-xs font-medium px-2 py-1 rounded-full bg-white/60 text-slate-700 border border-orange-200"
              >
                {language}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Experience and availability */}
      <div className="mb-4 relative z-10">
        <div className="flex items-center justify-between text-sm text-slate-600">
          {therapist.experience && (
            <span className="flex items-center">
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {therapist.experience} years
            </span>
          )}
          
          {therapist.nextAvailable && (
            <span className="flex items-center text-emerald-600">
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Available {therapist.nextAvailable}
            </span>
          )}
        </div>
      </div>

      {/* Price range */}
      {therapist.priceRange && (
        <div className="mb-4 relative z-10">
          <p className="text-sm text-slate-600">
            <span className="font-medium text-slate-800">${therapist.priceRange.min}-${therapist.priceRange.max}</span>
            <span className="text-slate-500"> per session</span>
          </p>
        </div>
      )}

      {/* Action buttons */}
      <div className="flex gap-2 relative z-10">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex-1 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-semibold py-2 px-4 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg"
          onClick={(e) => {
            e.stopPropagation();
            handleViewProfile();
          }}
        >
          View Profile
        </motion.button>
        
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="px-4 py-2 bg-white hover:bg-orange-50 border border-orange-200 hover:border-orange-300 text-orange-700 rounded-xl transition-all duration-200 shadow-sm hover:shadow-md"
          onClick={(e) => {
            e.stopPropagation();
            onConnect?.(therapist);
          }}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        </motion.button>
      </div>

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-100/0 to-amber-100/0 group-hover:from-orange-100/20 group-hover:to-amber-100/20 rounded-2xl transition-all duration-300" />
    </motion.div>
  );
};

export default TherapistCard;


