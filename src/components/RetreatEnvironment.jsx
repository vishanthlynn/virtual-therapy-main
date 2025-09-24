import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, Plane, Box } from '@react-three/drei';
import * as THREE from 'three';

// Forest Scene Component
const ForestScene = () => {
  const treeRef = useRef();
  const leavesRef = useRef();

  useFrame((state) => {
    // Gentle swaying animation for trees
    if (treeRef.current) {
      treeRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
    if (leavesRef.current) {
      leavesRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.3) * 0.05;
    }
  });

  return (
    <>
      {/* Ground */}
      <Plane args={[50, 50]} rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]}>
        <meshLambertMaterial color="#2d5016" />
      </Plane>
      
      {/* Trees */}
      {Array.from({ length: 8 }, (_, i) => (
        <group key={i} ref={i === 0 ? treeRef : null} position={[
          (Math.random() - 0.5) * 20,
          0,
          (Math.random() - 0.5) * 20
        ]}>
          {/* Tree trunk */}
          <Box args={[0.3, 4, 0.3]} position={[0, 0, 0]}>
            <meshLambertMaterial color="#8B4513" />
          </Box>
          {/* Tree leaves */}
          <Sphere 
            args={[2, 8, 6]} 
            position={[0, 3, 0]}
            ref={i === 0 ? leavesRef : null}
          >
            <meshLambertMaterial color="#228B22" />
          </Sphere>
        </group>
      ))}

      {/* Ambient lighting */}
      <ambientLight intensity={0.6} color="#ffffff" />
      <directionalLight position={[10, 10, 5]} intensity={0.8} color="#ffeaa7" />
    </>
  );
};

// Beach Scene Component
const BeachScene = () => {
  const waveRef = useRef();
  const wave2Ref = useRef();

  useFrame((state) => {
    // Gentle wave animation
    if (waveRef.current) {
      waveRef.current.position.z = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
      waveRef.current.material.opacity = 0.7 + Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
    if (wave2Ref.current) {
      wave2Ref.current.position.z = Math.sin(state.clock.elapsedTime * 0.3 + 1) * 0.15;
    }
  });

  return (
    <>
      {/* Sand */}
      <Plane args={[50, 50]} rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]}>
        <meshLambertMaterial color="#F4E4BC" />
      </Plane>
      
      {/* Ocean */}
      <Plane args={[50, 30]} rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.9, -10]}>
        <meshLambertMaterial color="#006994" opacity={0.8} transparent />
      </Plane>

      {/* Waves */}
      <Sphere args={[15, 32, 16]} position={[0, -8, -5]} ref={waveRef}>
        <meshLambertMaterial color="#74b9ff" transparent opacity={0.6} />
      </Sphere>
      
      <Sphere args={[12, 32, 16]} position={[5, -7, -8]} ref={wave2Ref}>
        <meshLambertMaterial color="#74b9ff" transparent opacity={0.4} />
      </Sphere>

      {/* Sun */}
      <Sphere args={[2]} position={[-15, 10, -20]}>
        <meshBasicMaterial color="#ffeaa7" />
      </Sphere>

      {/* Ambient lighting */}
      <ambientLight intensity={0.8} color="#ffffff" />
      <directionalLight position={[-15, 10, -20]} intensity={1.2} color="#ffeaa7" />
    </>
  );
};

// Mountain Scene Component
const MountainScene = () => {
  const cloudRef = useRef();
  const cloud2Ref = useRef();

  useFrame((state) => {
    // Floating clouds animation
    if (cloudRef.current) {
      cloudRef.current.position.x = Math.sin(state.clock.elapsedTime * 0.2) * 2;
      cloudRef.current.position.y = 8 + Math.sin(state.clock.elapsedTime * 0.3) * 0.5;
    }
    if (cloud2Ref.current) {
      cloud2Ref.current.position.x = -5 + Math.sin(state.clock.elapsedTime * 0.15) * 1.5;
      cloud2Ref.current.position.y = 6 + Math.sin(state.clock.elapsedTime * 0.25) * 0.3;
    }
  });

  return (
    <>
      {/* Ground */}
      <Plane args={[50, 50]} rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]}>
        <meshLambertMaterial color="#8FBC8F" />
      </Plane>

      {/* Mountains */}
      {Array.from({ length: 5 }, (_, i) => (
        <group key={i} position={[
          (i - 2) * 8,
          0,
          -15 - i * 2
        ]}>
          <Box args={[6, 8 + Math.random() * 4, 6]} position={[0, 2, 0]}>
            <meshLambertMaterial color="#696969" />
          </Box>
          {/* Snow caps */}
          <Box args={[4, 2, 4]} position={[0, 6 + Math.random() * 2, 0]}>
            <meshLambertMaterial color="#ffffff" />
          </Box>
        </group>
      ))}

      {/* Clouds */}
      <Sphere args={[3, 8, 6]} position={[0, 8, -10]} ref={cloudRef}>
        <meshLambertMaterial color="#ffffff" transparent opacity={0.8} />
      </Sphere>
      
      <Sphere args={[2, 8, 6]} position={[-5, 6, -8]} ref={cloud2Ref}>
        <meshLambertMaterial color="#ffffff" transparent opacity={0.6} />
      </Sphere>

      {/* Pine trees */}
      {Array.from({ length: 6 }, (_, i) => (
        <group key={i} position={[
          (Math.random() - 0.5) * 15,
          0,
          (Math.random() - 0.5) * 10
        ]}>
          <Box args={[0.2, 3, 0.2]} position={[0, -0.5, 0]}>
            <meshLambertMaterial color="#8B4513" />
          </Box>
          <Box args={[1.5, 3, 1.5]} position={[0, 1.5, 0]}>
            <meshLambertMaterial color="#0F4F0F" />
          </Box>
        </group>
      ))}

      {/* Ambient lighting */}
      <ambientLight intensity={0.5} color="#ffffff" />
      <directionalLight position={[10, 10, 5]} intensity={0.7} color="#87CEEB" />
    </>
  );
};

// Main Environment Component
const RetreatEnvironment = ({ environment = 'forest' }) => {
  const getScene = () => {
    switch (environment) {
      case 'beach':
        return <BeachScene />;
      case 'mountain':
        return <MountainScene />;
      default:
        return <ForestScene />;
    }
  };

  return (
    <div className="absolute inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 5, 15], fov: 60 }}
        style={{ background: environment === 'beach' ? '#87CEEB' : environment === 'mountain' ? '#B0E0E6' : '#87CEEB' }}
      >
        {getScene()}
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
  );
};

export default RetreatEnvironment;