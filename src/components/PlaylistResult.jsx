import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, SkipForward, SkipBack, Heart, Share2, Volume2, ArrowLeft } from 'lucide-react';

const PlaylistResult = ({ playlist, moodProfile, onSave, onBackToWelcome }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState(0);
  const [playTime, setPlayTime] = useState(0);
  const [isSaved, setIsSaved] = useState(false);
  const intervalRef = useRef();

  // Simulate audio playback (in real app, you'd use Howler.js or Web Audio API)
  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setPlayTime(prev => {
          const currentTrackDuration = getDurationInSeconds(playlist.tracks[currentTrack].duration);
          if (prev >= currentTrackDuration) {
            handleNext();
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [isPlaying, currentTrack]);

  const getDurationInSeconds = (duration) => {
    const [min, sec] = duration.split(':').map(Number);
    return min * 60 + sec;
  };

  const formatTime = (seconds) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min}:${sec.toString().padStart(2, '0')}`;
  };

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    if (currentTrack < playlist.tracks.length - 1) {
      setCurrentTrack(currentTrack + 1);
      setPlayTime(0);
    }
  };

  const handlePrevious = () => {
    if (currentTrack > 0) {
      setCurrentTrack(currentTrack - 1);
      setPlayTime(0);
    }
  };

  const handleSave = () => {
    onSave(playlist);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const handleTrackSelect = (index) => {
    setCurrentTrack(index);
    setPlayTime(0);
  };

  const getMoodTags = () => {
    return [
      moodProfile.emotionalTone,
      moodProfile.copingStyle,
      moodProfile.timeContext,
      `Energy: ${moodProfile.energy}/10`
    ].filter(Boolean);
  };

  const currentTrackDuration = getDurationInSeconds(playlist.tracks[currentTrack].duration);
  const progress = (playTime / currentTrackDuration) * 100;

  return (
    <motion.div
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="bg-white/70 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden"
    >
      {/* Header */}
      <div className={`bg-gradient-to-r ${playlist.color} p-8 text-center`}>
        <motion.h1
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-3xl md:text-4xl font-bold text-gray-800 mb-2"
        >
          Here's your personalized playlist! 🎵
        </motion.h1>
        <motion.h2
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-2xl font-bold text-gray-700 mb-2"
        >
          {playlist.name}
        </motion.h2>
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-lg text-gray-600 max-w-2xl mx-auto"
        >
          {playlist.description}
        </motion.p>

        {/* Mood Tags */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex flex-wrap gap-2 justify-center mt-4"
        >
          {getMoodTags().map((tag, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-white/30 backdrop-blur-sm rounded-full text-sm font-medium text-gray-700"
            >
              {tag}
            </span>
          ))}
        </motion.div>
      </div>

      <div className="p-8">
        {/* Current Track Display */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center mb-8"
        >
          <h3 className="text-xl font-bold text-gray-800 mb-1">
            {playlist.tracks[currentTrack].title}
          </h3>
          <p className="text-gray-600 text-lg">
            {playlist.tracks[currentTrack].artist}
          </p>

          {/* Progress Bar */}
          <div className="mt-4 space-y-2">
            <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
              <motion.div
                className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
            <div className="flex justify-between text-sm text-gray-500">
              <span>{formatTime(playTime)}</span>
              <span>{playlist.tracks[currentTrack].duration}</span>
            </div>
          </div>
        </motion.div>

        {/* Playback Controls */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="flex justify-center items-center space-x-4 mb-8"
        >
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handlePrevious}
            disabled={currentTrack === 0}
            className={`p-3 rounded-full transition-colors ${
              currentTrack === 0
                ? 'text-gray-400 cursor-not-allowed'
                : 'text-gray-700 hover:text-purple-600 hover:bg-purple-100'
            }`}
            aria-label="Previous track"
          >
            <SkipBack className="w-6 h-6" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handlePlayPause}
            className="p-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
            aria-label={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8 ml-1" />}
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleNext}
            disabled={currentTrack === playlist.tracks.length - 1}
            className={`p-3 rounded-full transition-colors ${
              currentTrack === playlist.tracks.length - 1
                ? 'text-gray-400 cursor-not-allowed'
                : 'text-gray-700 hover:text-purple-600 hover:bg-purple-100'
            }`}
            aria-label="Next track"
          >
            <SkipForward className="w-6 h-6" />
          </motion.button>
        </motion.div>

        {/* Track List */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="space-y-2 mb-8"
        >
          <h4 className="text-lg font-semibold text-gray-800 mb-4">Playlist Tracks</h4>
          {playlist.tracks.map((track, index) => (
            <motion.button
              key={index}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleTrackSelect(index)}
              className={`w-full p-4 rounded-xl text-left transition-all duration-300 ${
                currentTrack === index
                  ? 'bg-gradient-to-r from-purple-100 to-blue-100 border-2 border-purple-300'
                  : 'bg-gray-50 hover:bg-gray-100 border-2 border-transparent'
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-800">{track.title}</p>
                  <p className="text-sm text-gray-600">{track.artist}</p>
                </div>
                <div className="flex items-center space-x-2">
                  {currentTrack === index && isPlaying && (
                    <div className="flex space-x-1">
                      {[...Array(3)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="w-1 bg-purple-500 rounded-full"
                          animate={{
                            height: [4, 16, 4],
                          }}
                          transition={{
                            duration: 0.8,
                            repeat: Infinity,
                            delay: i * 0.2,
                          }}
                        />
                      ))}
                    </div>
                  )}
                  <span className="text-sm text-gray-500">{track.duration}</span>
                </div>
              </div>
            </motion.button>
          ))}
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-between items-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onBackToWelcome}
            className="flex items-center space-x-2 px-6 py-3 text-gray-600 hover:text-purple-600 transition-colors duration-300"
            aria-label="Go back to welcome screen"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Create Another Playlist</span>
          </motion.button>

          <div className="flex gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleSave}
              className={`flex items-center space-x-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                isSaved
                  ? 'bg-green-500 text-white'
                  : 'bg-gradient-to-r from-pink-500 to-rose-500 text-white hover:shadow-lg'
              }`}
              aria-label="Save playlist"
            >
              <Heart className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
              <span>{isSaved ? 'Saved!' : 'Save Playlist'}</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-2 px-6 py-3 bg-gray-200 text-gray-700 rounded-full font-semibold hover:bg-gray-300 transition-all duration-300"
              aria-label="Share playlist"
            >
              <Share2 className="w-5 h-5" />
              <span>Share</span>
            </motion.button>
          </div>
        </motion.div>

        {/* Volume Control (Visual Only) */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.8 }}
          className="flex items-center justify-center space-x-3 mt-6 text-gray-500"
        >
          <Volume2 className="w-5 h-5" />
          <div className="w-24 h-1 bg-gray-300 rounded-full">
            <div className="w-3/4 h-1 bg-purple-500 rounded-full"></div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default PlaylistResult;