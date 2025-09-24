import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from '../lib/firebase';
import AudioRecorder from './AudioRecorder';

const ShareStoryModal = ({ isOpen, onClose, onStoryShared }) => {
  const [activeTab, setActiveTab] = useState('write'); // 'write' or 'record'
  const [title, setTitle] = useState('');
  const [text, setText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [audioBlob, setAudioBlob] = useState(null);
  const [audioUrl, setAudioUrl] = useState(null);
  const [error, setError] = useState(null);

  const resetForm = () => {
    setTitle('');
    setText('');
    setAudioBlob(null);
    setAudioUrl(null);
    setError(null);
    setActiveTab('write');
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleAudioRecording = (blob, url) => {
    setAudioBlob(blob);
    setAudioUrl(url);
  };

  const submitStory = async () => {
    if (!title.trim()) {
      setError('Please provide a title for your story');
      return;
    }

    if (activeTab === 'write' && !text.trim()) {
      setError('Please write your story');
      return;
    }

    if (activeTab === 'record' && !audioBlob) {
      setError('Please record your story');
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      let finalAudioUrl = null;
      
      // Upload audio if we have it
      if (audioBlob) {
        const audioPath = `stories/${Date.now()}-${Math.random().toString(36).substr(2, 9)}.webm`;
        const audioRef = ref(storage, audioPath);
        
        const snapshot = await uploadBytes(audioRef, audioBlob, {
          contentType: 'audio/webm'
        });
        
        finalAudioUrl = await getDownloadURL(snapshot.ref);
      }

      // Create story document
      const storyData = {
        title: title.trim(),
        text: activeTab === 'write' ? text.trim() : '',
        audioUrl: finalAudioUrl || '',
        approved: false, // Stories need approval before appearing
        echoes: [],
        createdAt: serverTimestamp(),
        uid: null, // Anonymous for now
        author: 'Anonymous'
      };

      const docRef = await addDoc(collection(db, 'stories'), storyData);
      
      // Call callback with the new story (including generated ID)
      if (onStoryShared) {
        onStoryShared({
          id: docRef.id,
          ...storyData,
          createdAt: new Date() // Use current date for immediate UI update
        });
      }

      // Reset and close
      resetForm();
      onClose();
      
    } catch (err) {
      console.error('Error submitting story:', err);
      setError('Failed to submit story. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={(e) => e.target === e.currentTarget && handleClose()}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Share Your Voice</h2>
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleClose}
                className="text-white/80 hover:text-white text-2xl"
              >
                ×
              </motion.button>
            </div>
            <p className="text-white/90 mt-2">
              Your story matters. Choose how you'd like to share it with the community.
            </p>
          </div>

          {/* Tab Navigation */}
          <div className="flex border-b border-gray-200">
            {[
              { id: 'write', label: 'Write Your Story', icon: '✍️' },
              { id: 'record', label: 'Record Your Story', icon: '🎙️' }
            ].map((tab) => (
              <motion.button
                key={tab.id}
                whileHover={{ y: -1 }}
                whileTap={{ y: 0 }}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 py-4 px-6 text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'border-b-2 border-purple-500 text-purple-600 bg-purple-50'
                    : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </motion.button>
            ))}
          </div>

          {/* Content */}
          <div className="p-6 max-h-[calc(90vh-200px)] overflow-y-auto">
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-red-100 border border-red-300 text-red-700 px-4 py-3 rounded-lg mb-6"
              >
                {error}
              </motion.div>
            )}

            {/* Title Input (always visible) */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Story Title *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Give your story a meaningful title..."
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                maxLength={100}
              />
              <div className="text-xs text-gray-500 mt-1">
                {title.length}/100 characters
              </div>
            </div>

            <AnimatePresence mode="wait">
              {activeTab === 'write' ? (
                <motion.div
                  key="write-tab"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                >
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Your Story *
                  </label>
                  <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Share your experience, thoughts, or feelings. Your story can help others feel less alone..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 resize-none h-40"
                    maxLength={2000}
                  />
                  <div className="text-xs text-gray-500 mt-1">
                    {text.length}/2000 characters
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="record-tab"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="text-center"
                >
                  <p className="text-gray-600 mb-6">
                    Record up to 5 minutes of audio to share your story with your voice.
                  </p>
                  
                  <AudioRecorder
                    onRecordingComplete={handleAudioRecording}
                    maxDuration={300000} // 5 minutes
                    buttonText="Start Recording Your Story"
                    recordingText="Recording your story..."
                  />
                  
                  {audioUrl && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-6 p-4 bg-green-50 border border-green-200 rounded-xl"
                    >
                      <p className="text-green-800 font-medium mb-2">
                        ✓ Story recorded successfully!
                      </p>
                      <p className="text-sm text-green-600">
                        Your audio story is ready to be shared.
                      </p>
                    </motion.div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Footer */}
          <div className="bg-gray-50 px-6 py-4 flex items-center justify-between">
            <div className="text-sm text-gray-600">
              <span className="inline-block w-2 h-2 bg-orange-400 rounded-full mr-2"></span>
              Stories are reviewed before being shared publicly
            </div>
            
            <div className="flex space-x-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleClose}
                disabled={isSubmitting}
                className="px-6 py-2 border border-gray-300 rounded-full text-gray-700 hover:bg-gray-50 transition-all duration-200 disabled:opacity-50"
              >
                Cancel
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={submitStory}
                disabled={isSubmitting}
                className="px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full hover:from-purple-700 hover:to-pink-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
              >
                {isSubmitting && (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                  />
                )}
                <span>{isSubmitting ? 'Sharing...' : 'Share Story'}</span>
              </motion.button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ShareStoryModal;