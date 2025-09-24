import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TherapistCard from '../components/TherapistCard';
import { THERAPIST_DATA } from '../data/therapists';

const Therapists = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('all');
  const [selectedLanguage, setSelectedLanguage] = useState('all');
  const [sortBy, setSortBy] = useState('rating'); // rating, experience, availability
  const [showFilters, setShowFilters] = useState(false);

  // Get unique specialties and languages for filters
  const specialties = useMemo(() => {
    const allSpecialties = THERAPIST_DATA.flatMap(t => [t.specialty, ...t.subSpecialties]);
    return [...new Set(allSpecialties)];
  }, []);

  const languages = useMemo(() => {
    const allLanguages = THERAPIST_DATA.flatMap(t => t.languages);
    return [...new Set(allLanguages)];
  }, []);

  // Filter and sort therapists
  const filteredTherapists = useMemo(() => {
    let filtered = THERAPIST_DATA.filter(therapist => {
      const searchMatch = !searchQuery || 
        therapist.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        therapist.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
        therapist.subSpecialties.some(sub => sub.toLowerCase().includes(searchQuery.toLowerCase()));
      
      const specialtyMatch = selectedSpecialty === 'all' ||
        therapist.specialty === selectedSpecialty ||
        therapist.subSpecialties.includes(selectedSpecialty);
      
      const languageMatch = selectedLanguage === 'all' ||
        therapist.languages.includes(selectedLanguage);
      
      return searchMatch && specialtyMatch && languageMatch;
    });

    // Sort filtered results
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'rating':
          return b.rating - a.rating;
        case 'experience':
          return b.experience - a.experience;
        case 'availability':
          // Online therapists first, then by next available
          if (a.isOnline !== b.isOnline) return b.isOnline - a.isOnline;
          const availabilityOrder = { 'Today': 0, 'Tomorrow': 1, 'This Week': 2, 'Next Week': 3 };
          return (availabilityOrder[a.nextAvailable] || 4) - (availabilityOrder[b.nextAvailable] || 4);
        default:
          return 0;
      }
    });

    return filtered;
  }, [searchQuery, selectedSpecialty, selectedLanguage, sortBy]);

  const handleConnect = (therapist) => {
    console.log('Connect with:', therapist.name);
    // TODO: Open connect modal
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-orange-400 via-amber-400 to-yellow-400 text-white">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Find Your Guide
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              Connect with compassionate, verified mental health professionals who understand your journey and are here to support your growth.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Search and Filter Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="bg-white rounded-3xl p-6 shadow-xl border border-orange-100 mb-8"
        >
          {/* Search Bar */}
          <div className="relative mb-6">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 border border-orange-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-300 focus:border-transparent text-lg placeholder-gray-400"
              placeholder="Search by name, specialty, or approach..."
            />
          </div>

          {/* Filter Toggle */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-4">
              <span className="text-gray-700 font-medium">Found {filteredTherapists.length} therapists</span>
              {(selectedSpecialty !== 'all' || selectedLanguage !== 'all' || searchQuery) && (
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedSpecialty('all');
                    setSelectedLanguage('all');
                  }}
                  className="text-orange-600 hover:text-orange-700 text-sm font-medium flex items-center"
                >
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  Clear filters
                </button>
              )}
            </div>
            
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center px-4 py-2 bg-orange-100 hover:bg-orange-200 text-orange-700 rounded-xl transition-colors duration-200"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" />
              </svg>
              Filters & Sort
            </button>
          </div>

          {/* Expanded Filters */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="grid md:grid-cols-3 gap-4 pt-4 border-t border-orange-100"
              >
                {/* Specialty Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Specialty
                  </label>
                  <select
                    value={selectedSpecialty}
                    onChange={(e) => setSelectedSpecialty(e.target.value)}
                    className="w-full px-3 py-2 border border-orange-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-300"
                  >
                    <option value="all">All Specialties</option>
                    {specialties.map(specialty => (
                      <option key={specialty} value={specialty}>{specialty}</option>
                    ))}
                  </select>
                </div>

                {/* Language Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Language
                  </label>
                  <select
                    value={selectedLanguage}
                    onChange={(e) => setSelectedLanguage(e.target.value)}
                    className="w-full px-3 py-2 border border-orange-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-300"
                  >
                    <option value="all">All Languages</option>
                    {languages.map(language => (
                      <option key={language} value={language}>{language}</option>
                    ))}
                  </select>
                </div>

                {/* Sort By */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Sort By
                  </label>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full px-3 py-2 border border-orange-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-300"
                  >
                    <option value="rating">Highest Rated</option>
                    <option value="experience">Most Experience</option>
                    <option value="availability">Earliest Available</option>
                  </select>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Therapist Grid */}
        <AnimatePresence mode="wait">
          {filteredTherapists.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center py-16"
            >
              <div className="max-w-md mx-auto">
                <div className="text-6xl mb-6">🔍</div>
                <h3 className="text-2xl font-semibold text-gray-800 mb-4">No therapists found</h3>
                <p className="text-gray-600 mb-6">
                  Try adjusting your search criteria or clearing the filters to see more options.
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedSpecialty('all');
                    setSelectedLanguage('all');
                  }}
                  className="bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold py-3 px-6 rounded-xl hover:from-orange-600 hover:to-amber-600 transition-all duration-200"
                >
                  Clear All Filters
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="grid md:grid-cols-2 xl:grid-cols-3 gap-8"
            >
              {filteredTherapists.map((therapist, index) => (
                <motion.div
                  key={therapist.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  <TherapistCard
                    therapist={therapist}
                    onConnect={handleConnect}
                  />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Call to Action Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-16 text-center bg-gradient-to-r from-orange-100 to-amber-100 rounded-3xl p-8 border border-orange-200"
        >
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Not sure where to start?
          </h2>
          <p className="text-lg text-gray-700 mb-6 max-w-2xl mx-auto">
            Our team can help you find the perfect therapist match based on your specific needs and preferences.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold py-3 px-8 rounded-xl hover:from-orange-600 hover:to-amber-600 transition-all duration-200 shadow-lg"
            >
              Get Matched
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white hover:bg-orange-50 border border-orange-300 hover:border-orange-400 text-orange-700 font-semibold py-3 px-8 rounded-xl transition-all duration-200 shadow-md"
            >
              Learn About Therapy
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Therapists;


