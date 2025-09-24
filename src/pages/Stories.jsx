import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars, Text } from '@react-three/drei';
import { collection, query, where, onSnapshot, orderBy } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { StoryOrb } from '../components/StoryOrb';
import ShareStoryModal from '../components/ShareStoryModal';
import StoryPlayerModal from '../components/StoryPlayerModal';

// Floating particles component for ambient atmosphere
function FloatingParticles() {
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < 100; i++) {
      temp.push({
        position: [
          (Math.random() - 0.5) * 100,
          (Math.random() - 0.5) * 50,
          (Math.random() - 0.5) * 100
        ],
        scale: Math.random() * 0.5 + 0.1,
        speed: Math.random() * 0.02 + 0.005
      });
    }
    return temp;
  }, []);

  return (
    <>
      {particles.map((particle, i) => (
        <FloatingParticle key={i} {...particle} index={i} />
      ))}
    </>
  );
}

function FloatingParticle({ position, scale, speed, index }) {
  const meshRef = React.useRef();

  useFrame((state) => {
    if (!meshRef.current) return;
    
    const time = state.clock.getElapsedTime();
    meshRef.current.position.y += Math.sin(time * speed + index) * 0.01;
    meshRef.current.rotation.x += speed * 0.5;
    meshRef.current.rotation.y += speed * 0.3;
  });

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      <sphereGeometry args={[0.1, 8, 8]} />
      <meshBasicMaterial 
        color="#ffffff" 
        transparent 
        opacity={0.3}
        emissive="#4338ca"
        emissiveIntensity={0.2}
      />
    </mesh>
  );
}

// 3D Story Field component
function StoryField({ stories, onStorySelect }) {
  // Calculate positions for stories in 3D space
  const positions = useMemo(() => {
    const arr = [];
    const radius = 12;
    const layers = 3;
    
    for (let i = 0; i < stories.length; i++) {
      const layer = Math.floor(i / 8);
      const indexInLayer = i % 8;
      const currentRadius = radius + layer * 4;
      const heightOffset = (layer - 1) * 8;
      
      const angle = (indexInLayer / 8) * Math.PI * 2;
      const x = Math.cos(angle) * currentRadius;
      const z = Math.sin(angle) * currentRadius;
      const y = heightOffset + (Math.sin(i * 0.5) * 3);
      
      arr.push([x, y, z]);
    }
    return arr;
  }, [stories.length]);

  return (
    <>
      {stories.map((story, index) => (
        <StoryOrb
          key={story.id}
          story={story}
          position={positions[index] || [0, 0, 0]}
          onClick={onStorySelect}
          index={index}
        />
      ))}
    </>
  );
}

const Stories = () => {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showShareModal, setShowShareModal] = useState(false);
  const [selectedStory, setSelectedStory] = useState(null);
  const [showPlayerModal, setShowPlayerModal] = useState(false);

  // Fetch stories from Firestore in real-time
  useEffect(() => {
    const storiesQuery = query(
      collection(db, 'stories'),
      where('approved', '==', true),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(
      storiesQuery,
      (snapshot) => {
        const fetchedStories = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setStories(fetchedStories);
        setLoading(false);
      },
      (error) => {
        console.error('Error fetching stories:', error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const handleStorySelect = (story) => {
    setSelectedStory(story);
    setShowPlayerModal(true);
  };

  const handleStoryShared = (newStory) => {
    // Story will be added via real-time listener when approved
    console.log('Story shared:', newStory.title);
  };

  const handleStoryUpdate = (updatedStory) => {
    setStories(prev => prev.map(story => 
      story.id === updatedStory.id ? updatedStory : story
    ));
    setSelectedStory(updatedStory);
  };

  return (
    <div className="min-h-screen w-full relative overflow-hidden">
      {/* Cosmic background with animated gradients */}
      <div 
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse at top, rgba(120, 53, 249, 0.3) 0%, transparent 60%),
            radial-gradient(ellipse at bottom left, rgba(236, 72, 153, 0.2) 0%, transparent 60%),
            radial-gradient(ellipse at bottom right, rgba(59, 130, 246, 0.2) 0%, transparent 60%),
            linear-gradient(180deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%)
          `
        }}
      />
      
      {/* Animated background elements */}
      <div className="absolute inset-0">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full opacity-10"
            style={{
              background: `radial-gradient(circle, ${
                ['#8b5cf6', '#ec4899', '#3b82f6', '#10b981', '#f59e0b'][i % 5]
              } 0%, transparent 70%)`,
              width: `${100 + i * 30}px`,
              height: `${100 + i * 30}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              x: [0, 30, -30, 0],
              y: [0, -40, 20, 0],
              scale: [1, 1.2, 0.8, 1],
            }}
            transition={{
              duration: 20 + i * 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Header */}
      <div className="relative z-10 text-center pt-16 pb-8">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4">
            <span className="bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent">
              The Echo Chamber
            </span>
          </h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed px-6"
          >
            A sanctuary where stories become light, and voices create ripples of connection across the digital cosmos.
          </motion.p>
          
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(139, 92, 246, 0.3)" }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowShareModal(true)}
            className="mt-8 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold py-4 px-8 rounded-full shadow-2xl transition-all duration-300 text-lg"
          >
            ✨ Share Your Voice ✨
          </motion.button>
        </motion.div>
      </div>

      {/* 3D Story Scene */}
      <div className="relative z-10 h-[70vh] w-full">
        <AnimatePresence>
          {loading ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center justify-center h-full"
            >
              <div className="text-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full mx-auto mb-4"
                />
                <p className="text-white/80 text-lg">Loading stories from the cosmos...</p>
              </div>
            </motion.div>
          ) : stories.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center justify-center h-full"
            >
              <div className="text-center max-w-md mx-auto px-6">
                <div className="text-6xl mb-6">🌟</div>
                <h3 className="text-2xl font-semibold text-white mb-4">The Chamber Awaits</h3>
                <p className="text-gray-300 mb-6">
                  Be the first to illuminate this space with your story. Every voice matters, every experience has value.
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowShareModal(true)}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold py-3 px-6 rounded-full shadow-lg"
                >
                  Share the First Story
                </motion.button>
              </div>
            </motion.div>
          ) : (
            <Canvas
              shadows
              camera={{ position: [0, 10, 25], fov: 60 }}
              style={{ background: 'transparent' }}
            >
              {/* Lighting */}
              <ambientLight intensity={0.4} color="#4338ca" />
              <pointLight position={[10, 10, 10]} intensity={1} color="#8b5cf6" />
              <pointLight position={[-10, -10, -10]} intensity={0.5} color="#ec4899" />
              
              {/* Background stars */}
              <Stars 
                radius={100} 
                depth={50} 
                count={5000} 
                factor={4} 
                saturation={0.3} 
                fade 
                speed={0.5}
              />
              
              {/* Floating particles for atmosphere */}
              <FloatingParticles />
              
              {/* Story orbs */}
              <StoryField 
                stories={stories} 
                onStorySelect={handleStorySelect} 
              />
              
              {/* Controls */}
              <OrbitControls 
                enablePan={false} 
                enableZoom={true}
                maxDistance={50}
                minDistance={15}
                maxPolarAngle={Math.PI / 1.8}
                minPolarAngle={Math.PI / 4}
                autoRotate
                autoRotateSpeed={0.5}
              />
            </Canvas>
          )}
        </AnimatePresence>
      </div>

      {/* Story count indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
        className="fixed bottom-8 right-8 bg-white/10 backdrop-blur-md rounded-2xl p-4 text-white border border-white/20"
      >
        <div className="text-center">
          <div className="text-2xl font-bold text-purple-300">{stories.length}</div>
          <div className="text-sm text-gray-300">Stories Shared</div>
        </div>
      </motion.div>

      {/* Modals */}
      <ShareStoryModal 
        isOpen={showShareModal}
        onClose={() => setShowShareModal(false)}
        onStoryShared={handleStoryShared}
      />
      
      <StoryPlayerModal
        story={selectedStory}
        isOpen={showPlayerModal}
        onClose={() => {
          setShowPlayerModal(false);
          setSelectedStory(null);
        }}
        onStoryUpdate={handleStoryUpdate}
      />
    </div>
  );
};

export default Stories;


