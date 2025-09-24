import React, { useRef, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, Plane, Box } from '@react-three/drei';
import { Howl } from 'howler';
import * as THREE from 'three';

// Simple animated tree component
const AnimatedTree = ({ position }) => {
  const treeRef = useRef();
  const leavesRef = useRef();

  useFrame((state) => {
    if (treeRef.current) {
      treeRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
    if (leavesRef.current) {
      leavesRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.3) * 0.05;
    }
  });

  return (
    <group position={position}>
      {/* Tree trunk */}
      <Box args={[0.3, 4, 0.3]} position={[0, 2, 0]} ref={treeRef}>
        <meshLambertMaterial color="#8B4513" />
      </Box>
      {/* Tree leaves */}
      <Sphere args={[2, 8, 6]} position={[0, 5, 0]} ref={leavesRef}>
        <meshLambertMaterial color="#228B22" />
      </Sphere>
    </group>
  );
};

// 3D Forest Scene
const ForestScene = () => {
  // Memoize tree positions to prevent them from changing on re-renders
  const trees = useMemo(() => 
    Array.from({ length: 15 }, (_, i) => ({
      id: i,
      position: [
        (Math.random() - 0.5) * 40,
        0, // Position on the ground plane
        (Math.random() - 0.5) * 40
      ]
    })), 
  []);

  return (
    <>
      {/* Ground */}
      <Plane args={[50, 50]} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <meshLambertMaterial color="#2d5016" />
      </Plane>
      
      {/* Multiple trees */}
      {trees.map((tree) => (
        <AnimatedTree
          key={tree.id}
          position={tree.position}
        />
      ))}

      {/* Lighting */}
      <ambientLight intensity={0.6} color="#ffffff" />
      <directionalLight position={[10, 10, 5]} intensity={0.8} color="#ffeaa7" />
    </>
  );
};

const RetreatLandingPage = ({ 
  onRetreatSelect, 
  enableAudio = true, 
  autoPlayAudio = false, 
  audioVolume = 0.3 
}) => {
  const soundRef = useRef(null);

  // Initialize audio
  useEffect(() => {
    if (enableAudio) {
      soundRef.current = new Howl({
        src: ['/audio/forest-ambience.mp3'],
        loop: true,
        volume: audioVolume,
        html5: true,
        onloaderror: () => console.log('Audio file not found, continuing without sound')
      });

      if (autoPlayAudio) {
        soundRef.current.play();
      }
    }

    return () => {
      if (soundRef.current) {
        soundRef.current.unload();
      }
    };
  }, [enableAudio, autoPlayAudio, audioVolume]);

  const retreats = [
    {
      id: 'mindful-breath',
      title: 'Mindful Breath',
      duration: '3 mins',
      description: 'Center yourself with guided breathing',
      icon: '🧘‍♀️',
      gradient: 'from-blue-400 to-purple-500'
    },
    {
      id: 'desk-yoga',
      title: 'Desk Yoga',
      duration: '2 mins',
      description: 'Release tension with gentle stretches',
      icon: '🧘‍♂️',
      gradient: 'from-green-400 to-blue-500'
    },
    {
      id: 'guided-visualization',
      title: 'Guided Visualization',
      duration: '5 mins',
      description: 'Journey through peaceful landscapes',
      icon: '🌅',
      gradient: 'from-orange-400 to-pink-500'
    }
  ];

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* 3D Background */}
      <div className="absolute inset-0">
        <Canvas
          camera={{ position: [0, 5, 15], fov: 60 }}
          style={{ background: 'linear-gradient(to bottom, #87CEEB, #98FB98)' }}
        >
          <ForestScene />
          <OrbitControls 
            enableZoom={false} 
            enablePan={false}
            enableRotate={true}
            autoRotate={true}
            autoRotateSpeed={0.5}
            maxPolarAngle={Math.PI / 2}
            minPolarAngle={Math.PI / 4}
          />
        </Canvas>
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center p-6">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 drop-shadow-2xl">
            Welcome to Your Retreat
          </h1>
          <p className="text-xl md:text-2xl text-white opacity-90 drop-shadow-lg">
            Choose your path to peace and tranquility
          </p>
        </motion.div>

        {/* Retreat Cards */}
        <motion.div
          className="grid md:grid-cols-3 gap-6 max-w-6xl w-full"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {retreats.map((retreat, index) => (
            <motion.div
              key={retreat.id}
              className="group cursor-pointer"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              whileHover={{ scale: 1.05, y: -10 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onRetreatSelect(retreat.id)}
            >
              <div className="relative overflow-hidden rounded-3xl shadow-2xl h-80 p-6 flex flex-col justify-between backdrop-blur-sm bg-white bg-opacity-10 border border-white border-opacity-20">
                {/* Background Gradient */}
                <div 
                  className={`absolute inset-0 bg-gradient-to-br ${retreat.gradient} opacity-80 group-hover:opacity-90 transition-opacity duration-300`}
                />
                
                {/* Content */}
                <div className="relative z-10 text-white">
                  <div className="text-5xl mb-4">{retreat.icon}</div>
                  <span className="inline-block px-3 py-1 bg-white bg-opacity-20 rounded-full text-sm font-medium mb-3">
                    {retreat.duration}
                  </span>
                  <h3 className="text-2xl font-bold mb-2">{retreat.title}</h3>
                </div>
                
                <div className="relative z-10 text-white">
                  <p className="text-white opacity-90 text-sm leading-relaxed">
                    {retreat.description}
                  </p>
                </div>

                {/* Hover Effect */}
                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Footer Message */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <p className="text-white opacity-80 text-lg drop-shadow-lg">
            🌿 Take a moment to breathe and find your inner peace
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default RetreatLandingPage;