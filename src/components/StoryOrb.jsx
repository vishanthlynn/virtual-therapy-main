import React, { useRef, useState, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, Text } from '@react-three/drei';
import { motion } from 'framer-motion';
import * as THREE from 'three';

// Main StoryOrb component
export const StoryOrb = ({ 
  story, 
  position = [0, 0, 0], 
  onClick, 
  index = 0 
}) => {
  const meshRef = useRef();
  const glowRef = useRef();
  const [hovered, setHovered] = useState(false);
  
  // Create unique colors based on story content
  const orbColor = useMemo(() => {
    const colors = [
      '#8B5CF6', // Purple
      '#EC4899', // Pink  
      '#F59E0B', // Amber
      '#10B981', // Emerald
      '#3B82F6', // Blue
      '#EF4444', // Red
      '#06B6D4', // Cyan
      '#84CC16'  // Lime
    ];
    
    // Use story ID or title to determine color consistently
    const colorIndex = story.id ? 
      story.id.charCodeAt(0) % colors.length : 
      index % colors.length;
    
    return colors[colorIndex];
  }, [story.id, story.title, index]);

  // Animation loop
  useFrame((state) => {
    if (!meshRef.current) return;
    
    const time = state.clock.getElapsedTime();
    const floatOffset = index * 2.3; // Offset animation per orb
    
    // Floating animation
    meshRef.current.position.y = position[1] + Math.sin(time * 0.8 + floatOffset) * 0.3;
    
    // Gentle rotation
    meshRef.current.rotation.y += 0.005;
    meshRef.current.rotation.x = Math.sin(time * 0.3 + floatOffset) * 0.1;
    
    // Scaling effect on hover
    const targetScale = hovered ? 1.2 : 1.0;
    meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
    
    // Glow effect
    if (glowRef.current) {
      glowRef.current.material.emissiveIntensity = hovered ? 0.8 : 0.4 + Math.sin(time + floatOffset) * 0.1;
    }
  });

  // Handle click with haptic feedback
  const handleClick = (e) => {
    e.stopPropagation();
    
    // Visual feedback
    if (meshRef.current) {
      meshRef.current.scale.set(0.8, 0.8, 0.8);
    }
    
    onClick?.(story);
  };

  return (
    <group position={position}>
      {/* Main orb */}
      <mesh
        ref={meshRef}
        onClick={handleClick}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        castShadow
        receiveShadow
      >
        <sphereGeometry args={[1.2, 32, 32]} />
        <meshPhysicalMaterial
          color={orbColor}
          transparent
          opacity={0.85}
          roughness={0.1}
          metalness={0.1}
          transmission={0.9}
          thickness={0.5}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </mesh>
      
      {/* Inner glow sphere */}
      <mesh ref={glowRef} scale={0.8}>
        <sphereGeometry args={[1.2, 16, 16]} />
        <meshBasicMaterial
          color={orbColor}
          transparent
          opacity={0.3}
          emissive={orbColor}
          emissiveIntensity={0.4}
        />
      </mesh>
      
      {/* Ambient light for each orb */}
      <pointLight
        position={[0, 0, 0]}
        intensity={hovered ? 2 : 1}
        distance={8}
        color={orbColor}
      />
      
      {/* Story title label */}
      <Html
        center
        position={[0, -2.2, 0]}
        style={{
          pointerEvents: 'none',
          userSelect: 'none'
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1, duration: 0.6 }}
          style={{
            background: hovered ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.85)',
            backdropFilter: 'blur(10px)',
            padding: '8px 16px',
            borderRadius: '20px',
            boxShadow: hovered ? 
              '0 8px 32px rgba(0,0,0,0.15)' : 
              '0 4px 20px rgba(0,0,0,0.1)',
            border: `1px solid ${orbColor}40`,
            transform: hovered ? 'scale(1.05)' : 'scale(1)',
            transition: 'all 0.3s ease',
            maxWidth: '200px',
            textAlign: 'center'
          }}
        >
          <div style={{
            color: '#1f2937',
            fontSize: '14px',
            fontWeight: '600',
            marginBottom: '4px',
            lineHeight: '1.2'
          }}>
            {story.title}
          </div>
          <div style={{
            color: '#6b7280',
            fontSize: '11px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px'
          }}>
            {story.audioUrl && (
              <span style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
                🎙️ Audio
              </span>
            )}
            {story.echoes?.length > 0 && (
              <span style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
                💫 {story.echoes.length} Echo{story.echoes.length !== 1 ? 's' : ''}
              </span>
            )}
          </div>
        </motion.div>
      </Html>
      
      {/* Echo orbs orbiting around main story */}
      {story.echoes?.length > 0 && (
        <EchoOrbitals 
          echoes={story.echoes} 
          parentColor={orbColor}
          parentPosition={position}
          radius={2.5}
        />
      )}
    </group>
  );
};

// Component for echo orbs orbiting around story orbs
export const EchoOrbitals = ({ echoes, parentColor, radius = 2.5 }) => {
  const groupRef = useRef();
  
  useFrame((state) => {
    if (!groupRef.current) return;
    
    // Rotate the entire group of echo orbs
    groupRef.current.rotation.y += 0.01;
  });

  return (
    <group ref={groupRef}>
      {echoes.slice(0, 8).map((echo, index) => ( // Limit to 8 echoes for performance
        <EchoOrb
          key={`${echo.createdAt}-${index}`}
          echo={echo}
          index={index}
          totalEchoes={Math.min(echoes.length, 8)}
          radius={radius}
          parentColor={parentColor}
        />
      ))}
    </group>
  );
};

// Individual echo orb component
export const EchoOrb = ({ 
  echo, 
  index, 
  totalEchoes, 
  radius, 
  parentColor 
}) => {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);

  // Calculate orbital position
  const angle = (index / totalEchoes) * Math.PI * 2;
  const position = [
    Math.cos(angle) * radius,
    Math.sin(index * 1.7) * 0.8, // Vary vertical position
    Math.sin(angle) * radius
  ];

  useFrame((state) => {
    if (!meshRef.current) return;
    
    const time = state.clock.getElapsedTime();
    
    // Gentle bobbing motion
    meshRef.current.position.y = position[1] + Math.sin(time * 2 + index) * 0.2;
    
    // Gentle rotation
    meshRef.current.rotation.x += 0.01;
    meshRef.current.rotation.y += 0.008;
    
    // Scale on hover
    const targetScale = hovered ? 0.8 : 0.5;
    meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
  });

  return (
    <mesh
      ref={meshRef}
      position={position}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onClick={(e) => {
        e.stopPropagation();
        // TODO: Play echo audio
        console.log('Playing echo:', echo);
      }}
    >
      <sphereGeometry args={[0.4, 16, 16]} />
      <meshPhysicalMaterial
        color={parentColor}
        transparent
        opacity={0.7}
        emissive={parentColor}
        emissiveIntensity={hovered ? 0.8 : 0.3}
        roughness={0.2}
        metalness={0.1}
      />
    </mesh>
  );
};

export default StoryOrb;