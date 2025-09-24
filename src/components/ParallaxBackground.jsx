import React from 'react';

const ParallaxBackground = ({ offsetX = 0, offsetY = 0 }) => {
  return (
    <div
      className="absolute inset-0 overflow-hidden"
      style={{
        transform: `translate3d(${offsetX}px, ${offsetY}px, 0)`,
        transition: 'transform 0.2s cubic-bezier(0.23, 1, 0.32, 1)'
      }}
    >
      {/* Decorative pastel blobs */}
      <div
        className="pointer-events-none absolute -top-20 -left-20 w-[40rem] h-[40rem] rounded-full blur-3xl"
        style={{ background: 'radial-gradient(circle at center, var(--blue-light), transparent 60%)', opacity: 0.8 }}
      />
      <div
        className="pointer-events-none absolute -bottom-16 -right-24 w-[36rem] h-[36rem] rounded-full blur-3xl"
        style={{ background: 'radial-gradient(circle at center, var(--teal-light), transparent 60%)', opacity: 0.8 }}
      />
      <div
        className="pointer-events-none absolute top-1/3 right-1/3 w-[28rem] h-[28rem] rounded-full blur-3xl"
        style={{ background: 'radial-gradient(circle at center, var(--purple-light), transparent 60%)', opacity: 0.7 }}
      />
    </div>
  );
};

export default ParallaxBackground;


