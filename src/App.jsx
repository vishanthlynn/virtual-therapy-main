import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

// Import Pages 
import Entry from './pages/Entry';
import Hub from './pages/Hub';
import Journal from './pages/Journal';
import Retreat from './pages/Retreat';
import Stories from './pages/Stories';
import Library from './pages/Library';
import Therapists from './pages/Therapists';
// Removed static imports to enable proper code-splitting via lazy imports
import Header from './components/Header';
import Chatbot from './components/Chatbot';
import Music from './pages/Music';

// Lazy load heavy components for better performance
const LazyTherapistDetail = React.lazy(() => import('./pages/TherapistDetail'));
const LazyCommunityPage = React.lazy(() => import('./pages/CommunityPage'));
const LazyGroupActivitiesPage = React.lazy(() => import('./pages/GroupActivitiesPage'));
const LazySessionRoom = React.lazy(() => import('./pages/SessionRoom'));

function App() {
  const location = useLocation();

  return (
    <>
      {location.pathname !== '/' && <Header />}
      {/* Persistent Sanctuary Guide */}
      <Chatbot />
      <AnimatePresence mode="wait">
        <React.Suspense 
          fallback={
            <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 flex items-center justify-center">
              <div className="text-center">
                <div className="animate-spin w-16 h-16 border-4 border-orange-300 border-t-transparent rounded-full mx-auto mb-4"></div>
                <p className="text-gray-600 text-lg">Loading...</p>
              </div>
            </div>
          }
        >
          <Routes location={location} key={location.pathname}>
            {/* Core App Routes */}
            <Route path="/" element={<Entry />} />
            <Route path="/hub" element={<Hub />} />
            <Route path="/journal" element={<Journal />} />
            <Route path="/retreat" element={<Retreat />} />
            <Route path="/stories" element={<Stories />} />
            <Route path="/library" element={<Library />} />
            
            {/* Therapy System Routes */}
            <Route path="/therapy" element={<Therapists />} />
            <Route path="/therapists" element={<Therapists />} />
            <Route path="/therapy/:therapistId" element={<LazyTherapistDetail />} />
            <Route path="/therapist/:therapistId" element={<LazyTherapistDetail />} />
            
            {/* Community & Activities Routes */}
            <Route path="/community/:therapistId" element={<LazyCommunityPage />} />
            <Route path="/activities/:therapistId" element={<LazyGroupActivitiesPage />} />
            <Route path="/music" element={<Music />} />
            
            {/* Private Session Route */}
            <Route path="/session/:therapistId" element={<LazySessionRoom />} />
            
            {/* Fallback for 404 */}
            <Route path="*" element={
              <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 flex items-center justify-center">
                <div className="text-center max-w-md mx-auto px-6">
                  <div className="text-6xl mb-6">🌱</div>
                  <h1 className="text-3xl font-bold text-gray-800 mb-4">Page Not Found</h1>
                  <p className="text-gray-600 mb-6">
                    The page you're looking for doesn't exist. Let's get you back to your wellness journey.
                  </p>
                  <button
                    onClick={() => window.location.href = '/hub'}
                    className="bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold py-3 px-6 rounded-xl hover:from-orange-600 hover:to-amber-600 transition-all duration-200"
                  >
                    Return to Hub
                  </button>
                </div>
              </div>
            } />
          </Routes>
        </React.Suspense>
      </AnimatePresence>
    </>
  );
}

export default App;
