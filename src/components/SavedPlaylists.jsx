import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Music, Play, Trash2 } from 'lucide-react';

const SavedPlaylists = ({ playlists, onPlaylistSelect, onPlaylistDelete }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getMoodSummary = (moodProfile) => {
    if (!moodProfile) return 'Unknown mood';
    return `${moodProfile.emotionalTone} • ${moodProfile.copingStyle} • Energy ${moodProfile.energy}/10`;
  };

  const handleDelete = (playlistId, e) => {
    e.stopPropagation();
    if (onPlaylistDelete) {
      onPlaylistDelete(playlistId);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10
      }
    }
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-2xl"
    >
      <div className="text-center mb-8">
        <motion.h2
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-3xl font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-green-600 bg-clip-text text-transparent mb-2"
        >
          Your Saved Playlists 🎵
        </motion.h2>
        <motion.p
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-gray-600 text-lg"
        >
          Revisit your personalized music collections based on past moods
        </motion.p>
      </div>

      <motion.div
        variants={containerVariants}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {playlists.map((playlist, index) => (
          <motion.div
            key={playlist.id || index}
            variants={itemVariants}
            whileHover={{ 
              scale: 1.03,
              transition: { type: "spring", stiffness: 300, damping: 20 }
            }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onPlaylistSelect(playlist)}
            className={`cursor-pointer bg-gradient-to-br ${playlist.color} rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-white/20`}
          >
            {/* Playlist Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-800 mb-1 line-clamp-2">
                  {playlist.name}
                </h3>
                <p className="text-sm text-gray-600 line-clamp-2">
                  {playlist.description}
                </p>
              </div>
              <div className="flex items-center space-x-2 ml-2">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    onPlaylistSelect(playlist);
                  }}
                  className="p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
                  aria-label={`Play ${playlist.name}`}
                >
                  <Play className="w-4 h-4 text-gray-700" />
                </motion.button>
                {onPlaylistDelete && (
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={(e) => handleDelete(playlist.id, e)}
                    className="p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-red-200/50 transition-colors"
                    aria-label={`Delete ${playlist.name}`}
                  >
                    <Trash2 className="w-4 h-4 text-red-600" />
                  </motion.button>
                )}
              </div>
            </div>

            {/* Mood Tags */}
            <div className="mb-4">
              <div className="flex flex-wrap gap-1 mb-2">
                {playlist.moodProfile && (
                  <>
                    <span className="px-2 py-1 bg-white/30 backdrop-blur-sm rounded-full text-xs font-medium text-gray-700">
                      {playlist.moodProfile.emotionalTone}
                    </span>
                    <span className="px-2 py-1 bg-white/30 backdrop-blur-sm rounded-full text-xs font-medium text-gray-700">
                      {playlist.moodProfile.copingStyle}
                    </span>
                    <span className="px-2 py-1 bg-white/30 backdrop-blur-sm rounded-full text-xs font-medium text-gray-700">
                      E: {playlist.moodProfile.energy}/10
                    </span>
                  </>
                )}
              </div>
              <p className="text-xs text-gray-600">
                {getMoodSummary(playlist.moodProfile)}
              </p>
            </div>

            {/* Track Count & Date */}
            <div className="flex items-center justify-between text-sm text-gray-600">
              <div className="flex items-center space-x-1">
                <Music className="w-4 h-4" />
                <span>{playlist.tracks?.length || 0} tracks</span>
              </div>
              <div className="flex items-center space-x-1">
                <Calendar className="w-4 h-4" />
                <span>{formatDate(playlist.savedAt || playlist.generatedAt)}</span>
              </div>
            </div>

            {/* Preview Track List */}
            <div className="mt-4 pt-4 border-t border-white/20">
              <div className="space-y-1">
                {playlist.tracks?.slice(0, 3).map((track, trackIndex) => (
                  <div key={trackIndex} className="flex items-center justify-between text-xs">
                    <span className="text-gray-700 truncate flex-1 mr-2">
                      {track.title} - {track.artist}
                    </span>
                    <span className="text-gray-500">{track.duration}</span>
                  </div>
                ))}
                {playlist.tracks?.length > 3 && (
                  <div className="text-xs text-gray-500 text-center mt-2">
                    +{playlist.tracks.length - 3} more tracks
                  </div>
                )}
              </div>
            </div>

            {/* Hover Effect Overlay */}
            <motion.div
              className="absolute inset-0 bg-white/10 rounded-2xl opacity-0 pointer-events-none"
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
            />
          </motion.div>
        ))}
      </motion.div>

      {playlists.length === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-12"
        >
          <Music className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500 text-lg">
            No saved playlists yet. Create your first mood-based playlist!
          </p>
        </motion.div>
      )}

      {/* Background Pattern */}
      <div className="absolute inset-0 overflow-hidden rounded-3xl pointer-events-none">
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-gradient-to-br from-purple-200/20 to-pink-200/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-gradient-to-br from-blue-200/20 to-green-200/20 rounded-full blur-3xl" />
      </div>
    </motion.div>
  );
};

export default SavedPlaylists;