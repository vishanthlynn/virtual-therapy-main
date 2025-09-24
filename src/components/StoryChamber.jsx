import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';

function Orb({ position = [0,0,0], color = '#ffd9a8', scale = 1, onSelect }) {
  const ref = useRef();
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    ref.current.position.y = position[1] + Math.sin(t + position[0]) * 0.2;
    ref.current.rotation.y += 0.002;
  });
  return (
    <mesh ref={ref} position={position} scale={scale} onClick={onSelect} castShadow>
      <sphereGeometry args={[1, 48, 48]} />
      <meshPhongMaterial color={color} transparent opacity={0.9} emissive={color} emissiveIntensity={0.3} />
    </mesh>
  );
}

function Field({ items = [], onSelect }) {
  const positions = useMemo(() => {
    const arr = [];
    const radius = 6;
    for (let i = 0; i < items.length; i++) {
      const angle = (i / Math.max(1, items.length)) * Math.PI * 2;
      const r = radius + (i % 3) * 1.2;
      arr.push([Math.cos(angle) * r, (i % 5) * 0.6 - 1.2, Math.sin(angle) * r]);
    }
    return arr;
  }, [items.length]);

  return (
    <>
      {items.map((it, idx) => (
        <Orb key={it.id} position={positions[idx] || [0,0,0]} color={it.flagged ? '#ffc28a' : '#cfead9'} scale={1.2} onSelect={() => onSelect(it)} />
      ))}
    </>
  );
}

const StoryChamber = ({ stories = [], onSelect }) => {
  return (
    <div className="w-full h-[420px] rounded-3xl overflow-hidden" style={{ background: 'radial-gradient( circle at 50% 0%, #f6fbf8, #f1efe8 )' }}>
      <Canvas shadows camera={{ position: [0, 3, 14], fov: 50 }}>
        <ambientLight intensity={0.7} />
        <directionalLight position={[5, 8, 5]} intensity={0.8} castShadow />
        <Field items={stories} onSelect={onSelect} />
      </Canvas>
    </div>
  );
};

export default StoryChamber;
