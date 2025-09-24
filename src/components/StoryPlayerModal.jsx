import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Howl } from 'howler';
import { doc, updateDoc, arrayUnion } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from '../lib/firebase';
import AudioRecorder from './AudioRecorder';

const StoryPlayerModal = ({ story, isOpen, onClose, onStoryUpdate }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [showEchoRecorder, setShowEchoRecorder] = useState(false);
  const [playingEchoIndex, setPlayingEchoIndex] = useState(null);
  const [isSubmittingEcho, setIsSubmittingEcho] = useState(false);
  const [storyEnded, setStoryEnded] = useState(false);
  
  const soundRef = useRef(null);
  const echoSoundsRef = useRef({});
  const progressIntervalRef = useRef(null);

  // Initialize audio when story changes
  useEffect(() => {
    if (!story?.audioUrl || !isOpen) return;

    // Clean up previous audio
    if (soundRef.current) {
      soundRef.current.stop();
      soundRef.current.unload();
    }

    // Create new Howl instance
    soundRef.current = new Howl({
      src: [story.audioUrl],
      volume: 0.8,
      onload: () => {
        setDuration(soundRef.current.duration());
      },
      onplay: () => {
        setIsPlaying(true);
        startProgressTracking();
      },
      onpause: () => {
        setIsPlaying(false);
        stopProgressTracking();
      },
      onend: () => {
        setIsPlaying(false);
        setCurrentTime(0);
        setStoryEnded(true);
        stopProgressTracking();
      },
      onloaderror: (id, error) => {
        console.error('Audio load error:', error);
      },
      onplayerror: (id, error) => {
        console.error('Audio play error:', error);
      }
    });

    // Auto-play the story
    soundRef.current.play();

    return () => {
      if (soundRef.current) {
        soundRef.current.stop();
        soundRef.current.unload();
      }
      stopProgressTracking();
    };
  }, [story?.audioUrl, isOpen]);

  // Track audio progress
  const startProgressTracking = () => {
    stopProgressTracking();
    progressIntervalRef.current = setInterval(() => {
      if (soundRef.current && soundRef.current.playing()) {
        setCurrentTime(soundRef.current.seek());
      }
    }, 100);
  };

  const stopProgressTracking = () => {
    if (progressIntervalRef.current) {
      clearInterval(progressIntervalRef.current);
      progressIntervalRef.current = null;
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (soundRef.current) {
        soundRef.current.stop();
        soundRef.current.unload();
      }
      Object.values(echoSoundsRef.current).forEach(sound => {
        sound.stop();
        sound.unload();
      });
      stopProgressTracking();
    };
  }, []);

  const togglePlayPause = () => {
    if (!soundRef.current) return;

    if (isPlaying) {
      soundRef.current.pause();
    } else {
      soundRef.current.play();
    }
  };

  const seekTo = (percentage) => {
    if (!soundRef.current || !duration) return;
    
    const newTime = (percentage / 100) * duration;
    soundRef.current.seek(newTime);
    setCurrentTime(newTime);
  };

  const playEcho = (echo, index) => {
    // Stop any currently playing echo
    Object.values(echoSoundsRef.current).forEach(sound => {
      sound.stop();
    });
    
    setPlayingEchoIndex(index);
    
    const echoSound = new Howl({
      src: [echo.url],
      volume: 0.9,
      onend: () => setPlayingEchoIndex(null),
      onloaderror: () => setPlayingEchoIndex(null),
      onplayerror: () => setPlayingEchoIndex(null)
    });
    
    echoSoundsRef.current[index] = echoSound;
    echoSound.play();
  };

  const handleEchoRecording = async (audioBlob, audioUrl) => {
    if (!story?.id) return;

    setIsSubmittingEcho(true);
    
    try {
      // Upload echo to Firebase Storage
      const echoPath = `echoes/${story.id}/${Date.now()}-${Math.random().toString(36).substr(2, 9)}.webm`;
      const echoRef = ref(storage, echoPath);
      
      const snapshot = await uploadBytes(echoRef, audioBlob, {
        contentType: 'audio/webm'
      });
      
      const downloadUrl = await getDownloadURL(snapshot.ref);
      
      // Create echo object
      const newEcho = {
        url: downloadUrl,
        createdAt: new Date().toISOString(),
        duration: 15 // seconds
      };
      
      // Update story in Firestore
      const storyDocRef = doc(db, 'stories', story.id);
      await updateDoc(storyDocRef, {
        echoes: arrayUnion(newEcho)
      });
      
      // Update local story state
      const updatedStory = {
        ...story,
        echoes: [...(story.echoes || []), newEcho]
      };
      
      if (onStoryUpdate) {
        onStoryUpdate(updatedStory);
      }
      
      setShowEchoRecorder(false);
      
      // Show success animation
      // TODO: Add particle effect animation
      
    } catch (error) {
      console.error('Error submitting echo:', error);
      // TODO: Show error message
    } finally {
      setIsSubmittingEcho(false);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progressPercentage = duration > 0 ? (currentTime / duration) * 100 : 0;

  if (!isOpen || !story) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="bg-gradient-to-br from-gray-900 to-purple-900 text-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden relative"
        >
          {/* Animated background pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 animate-pulse"></div>
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-white rounded-full"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                animate={{
                  opacity: [0.2, 0.8, 0.2],
                  scale: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 3 + Math.random() * 2,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                }}
              />
            ))}
          </div>

          {/* Header */}
          <div className="relative z-10 p-6 border-b border-white/10">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <motion.h1 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-2xl md:text-3xl font-bold mb-2 bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent"
                >
                  {story.title}
                </motion.h1>
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="text-gray-300 text-sm"
                >
                  By {story.author || 'Anonymous'} • {new Date(story.createdAt?.seconds * 1000 || story.createdAt).toLocaleDateString()}
                </motion.p>
              </div>
              
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="text-white/60 hover:text-white text-3xl ml-4"
              >
                ×
              </motion.button>
            </div>
          </div>

          {/* Main Content */}
          <div className="relative z-10 p-6 max-h-[calc(90vh-200px)] overflow-y-auto">
            {story.audioUrl ? (
              <>
                {/* Audio Player */}
                <div className="mb-8">
                  <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6">
                    {/* Progress Bar */}
                    <div className="mb-4">
                      <div className="flex justify-between text-sm text-gray-300 mb-2">
                        <span>{formatTime(currentTime)}</span>
                        <span>{formatTime(duration)}</span>
                      </div>
                      <div 
                        className="w-full h-2 bg-white/20 rounded-full cursor-pointer"
                        onClick={(e) => {
                          const rect = e.currentTarget.getBoundingClientRect();
                          const percentage = ((e.clientX - rect.left) / rect.width) * 100;
                          seekTo(percentage);
                        }}
                      >
                        <motion.div
                          className="h-full bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"
                          style={{ width: `${progressPercentage}%` }}
                          layout
                        />
                      </div>
                    </div>

                    {/* Controls */}
                    <div className="flex items-center justify-center space-x-4">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={togglePlayPause}
                        className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-2xl shadow-lg"
                      >
                        {isPlaying ? '⏸️' : '▶️'}
                      </motion.button>
                    </div>
                  </div>
                </div>

                {/* Text Content (if available) */}
                {story.text && (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="mb-8 bg-white/5 backdrop-blur-sm rounded-2xl p-6"
                  >
                    <h3 className="text-lg font-semibold mb-4 text-purple-200">Story Text</h3>
                    <p className="text-gray-200 leading-relaxed">{story.text}</p>
                  </motion.div>
                )}
              </>
            ) : (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8 bg-white/5 backdrop-blur-sm rounded-2xl p-6"
              >
                <p className="text-gray-200 leading-relaxed text-lg">{story.text}</p>
              </motion.div>
            )}

            {/* Echoes Section */}
            {story.echoes && story.echoes.length > 0 && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mb-8"
              >
                <h3 className="text-xl font-semibold mb-4 text-purple-200 flex items-center">
                  <span className="mr-2">💫</span>
                  Echoes of Support ({story.echoes.length})
                </h3>
                
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {story.echoes.map((echo, index) => (
                    <motion.button
                      key={`${echo.createdAt}-${index}`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => playEcho(echo, index)}
                      className={`p-4 rounded-xl transition-all duration-200 ${
                        playingEchoIndex === index
                          ? 'bg-gradient-to-r from-purple-500/50 to-pink-500/50 scale-105'
                          : 'bg-white/10 hover:bg-white/20'
                      }`}
                    >
                      <div className="text-2xl mb-2">
                        {playingEchoIndex === index ? '🔊' : '💬'}
                      </div>
                      <div className="text-xs text-gray-300">
                        {new Date(echo.createdAt).toLocaleDateString()}
                      </div>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Send Echo Section */}
            <AnimatePresence>
              {(storyEnded || !story.audioUrl) && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 backdrop-blur-sm rounded-2xl p-6 border border-white/10"
                >
                  {!showEchoRecorder ? (
                    <div className="text-center">
                      <h3 className="text-xl font-semibold mb-3 text-purple-200">
                        Send an Echo of Support
                      </h3>
                      <p className="text-gray-300 mb-4">
                        Share a 15-second message of encouragement, solidarity, or kindness.
                      </p>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setShowEchoRecorder(true)}
                        className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold py-3 px-8 rounded-full shadow-lg transition-all duration-200"
                      >
                        <span className="mr-2">🎙️</span>
                        Record Your Echo
                      </motion.button>
                    </div>
                  ) : (
                    <div className="text-center">
                      <h3 className="text-xl font-semibold mb-4 text-purple-200">
                        Record Your Echo of Support
                      </h3>
                      
                      <AudioRecorder
                        onRecordingComplete={handleEchoRecording}
                        maxDuration={15000} // 15 seconds
                        buttonText="Start Recording Echo"
                        recordingText="Recording echo..."
                      />
                      
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setShowEchoRecorder(false)}
                        className="mt-4 text-gray-400 hover:text-white transition-colors"
                      >
                        Cancel
                      </motion.button>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default StoryPlayerModal;