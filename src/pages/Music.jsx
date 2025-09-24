import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import "./src/styles/sliders.css";
import MoodQuestionnaire from '../components/MoodQuestionnaire';
import PlaylistResult from '../components/PlaylistResult';
import SavedPlaylists from '../components/SavedPlaylists';
import MusicAnimation from '../components/MusicAnimation';

const Music = () => {
  const [currentStep, setCurrentStep] = useState('welcome'); // 'welcome', 'questionnaire', 'result'
  const [moodProfile, setMoodProfile] = useState(null);
  const [generatedPlaylist, setGeneratedPlaylist] = useState(null);
  const [savedPlaylists, setSavedPlaylists] = useState([]);

  // Load saved playlists on component mount
  useEffect(() => {
    const saved = localStorage.getItem('savedMoodPlaylists');
    if (saved) {
      setSavedPlaylists(JSON.parse(saved));
    }
  }, []);

  const handleStartQuestionnaire = () => {
    setCurrentStep('questionnaire');
  };

  const handleQuestionnaireComplete = (profile) => {
    setMoodProfile(profile);
    const playlist = generatePlaylistFromMood(profile);
    setGeneratedPlaylist(playlist);
    setCurrentStep('result');
  };

  const generatePlaylistFromMood = (profile) => {
    // Mood mapping logic
    const { energy, emotionalTone, mentalFocus, socialDesire, copingStyle, timeContext } = profile;
    
    // Define playlist categories with example tracks
    const playlistCategories = {
      'Uplifting Indie Pop': {
        name: 'Uplifting Indie Pop',
        description: 'Bright, optimistic indie songs to lift your spirits',
        color: 'from-pink-200 to-yellow-200',
        tracks: [
          { title: 'Good as Hell', artist: 'Lizzo', duration: '3:34' },
          { title: 'Dog Days Are Over', artist: 'Florence + The Machine', duration: '4:15' },
          { title: 'Feel It Still', artist: 'Portugal. The Man', duration: '2:43' },
          { title: 'Electric Feel', artist: 'MGMT', duration: '3:49' }
        ]
      },
      'Lo-Fi Beats': {
        name: 'Lo-Fi Beats',
        description: 'Calm, focused instrumentals perfect for studying',
        color: 'from-green-200 to-blue-200',
        tracks: [
          { title: 'Tokyo Cafe', artist: 'Kupla', duration: '2:45' },
          { title: 'Homework', artist: 'Jinsang', duration: '1:58' },
          { title: 'Moonlight', artist: 'Idealism', duration: '2:12' },
          { title: 'Study Session', artist: 'Philanthrope', duration: '2:33' }
        ]
      },
      'Chill Instrumentals': {
        name: 'Chill Instrumentals',
        description: 'Soothing melodies to calm your mind',
        color: 'from-blue-200 to-purple-200',
        tracks: [
          { title: 'River', artist: 'Emancipator', duration: '4:12' },
          { title: 'Kiara', artist: 'Bonobo', duration: '5:03' },
          { title: 'Flume', artist: 'Bon Iver', duration: '3:20' },
          { title: 'Holocene', artist: 'Bon Iver', duration: '5:36' }
        ]
      },
      'Party Vibes': {
        name: 'Party Vibes',
        description: 'High-energy tracks for social gatherings',
        color: 'from-orange-200 to-pink-200',
        tracks: [
          { title: 'Levitating', artist: 'Dua Lipa', duration: '3:23' },
          { title: 'Blinding Lights', artist: 'The Weeknd', duration: '3:20' },
          { title: 'Good 4 U', artist: 'Olivia Rodrigo', duration: '2:58' },
          { title: 'As It Was', artist: 'Harry Styles', duration: '2:47' }
        ]
      },
      'Energizing Workout': {
        name: 'Energizing Workout',
        description: 'High-tempo beats to power your exercise',
        color: 'from-red-200 to-orange-200',
        tracks: [
          { title: 'Thunder', artist: 'Imagine Dragons', duration: '3:07' },
          { title: 'Stronger', artist: 'Kanye West', duration: '5:11' },
          { title: 'Till I Collapse', artist: 'Eminem', duration: '4:57' },
          { title: 'Eye of the Tiger', artist: 'Survivor', duration: '4:04' }
        ]
      },
      'Melancholic Reflection': {
        name: 'Melancholic Reflection',
        description: 'Emotional songs for introspective moments',
        color: 'from-gray-200 to-blue-200',
        tracks: [
          { title: 'Mad World', artist: 'Gary Jules', duration: '3:07' },
          { title: 'Hurt', artist: 'Johnny Cash', duration: '3:38' },
          { title: 'Black', artist: 'Pearl Jam', duration: '5:43' },
          { title: 'Creep', artist: 'Radiohead', duration: '3:58' }
        ]
      }
    };

    // Mood mapping algorithm
    let playlistKey = 'Lo-Fi Beats'; // default

    if (emotionalTone === 'Sad' && copingStyle === 'Uplift me') {
      playlistKey = 'Uplifting Indie Pop';
    } else if (emotionalTone === 'Calm' && copingStyle === 'Match mood' && timeContext === 'Studying') {
      playlistKey = 'Lo-Fi Beats';
    } else if (emotionalTone === 'Angry' && copingStyle === 'Calm me') {
      playlistKey = 'Chill Instrumentals';
    } else if (emotionalTone === 'Joyful' && socialDesire === 'With a crowd') {
      playlistKey = 'Party Vibes';
    } else if (timeContext === 'Exercising' && energy >= 7) {
      playlistKey = 'Energizing Workout';
    } else if (emotionalTone === 'Sad' && copingStyle === 'Match mood') {
      playlistKey = 'Melancholic Reflection';
    } else if (energy >= 8) {
      playlistKey = 'Party Vibes';
    } else if (energy <= 4) {
      playlistKey = 'Chill Instrumentals';
    }

    return {
      ...playlistCategories[playlistKey],
      generatedAt: new Date().toISOString(),
      moodProfile: profile
    };
  };

  const handleSavePlaylist = (playlist) => {
    const newSaved = [...savedPlaylists, {
      ...playlist,
      id: Date.now(),
      savedAt: new Date().toISOString()
    }];
    setSavedPlaylists(newSaved);
    localStorage.setItem('savedMoodPlaylists', JSON.stringify(newSaved));
  };

  const handleBackToWelcome = () => {
    setCurrentStep('welcome');
    setMoodProfile(null);
    setGeneratedPlaylist(null);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-gradient-to-br from-purple-100 via-blue-50 to-green-100"
    >
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8 max-w-7xl mx-auto">
          {/* Left Side - Animation */}
          <div className="lg:w-1/3">
            <MusicAnimation />
          </div>

          {/* Right Side - Main Content */}
          <div className="lg:w-2/3">
            {currentStep === 'welcome' && (
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-2xl"
              >
                <div className="text-center mb-8">
                  <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-green-600 bg-clip-text text-transparent mb-4">
                    Personalized Mood-Based Playlist Generator 🎶
                  </h1>
                  <p className="text-lg text-gray-700 max-w-2xl mx-auto leading-relaxed">
                    Let our AI-powered system curate the perfect playlist based on your current mood, 
                    energy level, and listening context. Answer a few questions and discover music 
                    that resonates with your soul.
                  </p>
                </div>

                <div className="flex justify-center">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleStartQuestionnaire}
                    className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-12 py-4 rounded-full text-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    Start Mood Check
                  </motion.button>
                </div>
              </motion.div>
            )}

            {currentStep === 'questionnaire' && (
              <MoodQuestionnaire
                onComplete={handleQuestionnaireComplete}
                onBack={handleBackToWelcome}
              />
            )}

            {currentStep === 'result' && (
              <PlaylistResult
                playlist={generatedPlaylist}
                moodProfile={moodProfile}
                onSave={handleSavePlaylist}
                onBackToWelcome={handleBackToWelcome}
              />
            )}
          </div>
        </div>

        {/* Saved Playlists Section */}
        {savedPlaylists.length > 0 && (
          <div className="mt-16">
            <SavedPlaylists 
              playlists={savedPlaylists}
              onPlaylistSelect={(playlist) => {
                setGeneratedPlaylist(playlist);
                setMoodProfile(playlist.moodProfile);
                setCurrentStep('result');
              }}
            />
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default Music;