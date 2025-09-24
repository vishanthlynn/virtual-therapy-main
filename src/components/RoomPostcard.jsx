import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import Lottie from 'lottie-react';

const clamp = (n, min, max) => Math.max(min, Math.min(n, max));

// Props:
// - id, title, subtitle, bg (css gradient or image), fg (React node), onClick
// - lottieData (optional JSON object)
// - lottieUrl (optional public path like '/animations/retreat.json')
// - lottieStyle (optional), lottieLoop (default true)
const RoomPostcard = ({ id, title, subtitle, bg, fg, onClick, lottieData, lottieUrl, lottieStyle, lottieLoop = true }) => {
  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [loadedAnim, setLoadedAnim] = useState(null);
  const loadingRef = useRef(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-50, 50], [6, -6]);
  const rotateY = useTransform(x, [-50, 50], [-6, 6]);

  const bgX = useTransform(x, [-50, 50], [-6, 6]);
  const bgY = useTransform(y, [-50, 50], [-6, 6]);
  const fgX = useTransform(x, [-50, 50], [-12, 12]);
  const fgY = useTransform(y, [-50, 50], [-12, 12]);

  const onMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    x.set(clamp(e.clientX - cx, -50, 50));
    y.set(clamp(e.clientY - cy, -50, 50));
  };

  const onLeave = () => { x.set(0); y.set(0); };

  const handleHoverStart = () => {
    setIsHovered(true);
    if (!lottieData && lottieUrl && !loadedAnim && !loadingRef.current) {
      loadingRef.current = true;
      fetch(lottieUrl)
        .then((r) => (r.ok ? r.json() : Promise.reject(new Error('Failed to load lottie'))))
        .then((json) => setLoadedAnim(json))
        .catch(() => {})
        .finally(() => { loadingRef.current = false; });
    }
  };

  return (
    <motion.div
      ref={cardRef}
      layoutId={`card-${id}`}
      onMouseMove={onMove}
      onMouseLeave={() => { onLeave(); setIsHovered(false); }}
      onHoverStart={handleHoverStart}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ scale: 1.05 }}
      onClick={onClick}
      className="relative rounded-3xl overflow-hidden cursor-pointer"
      style={{
        height: 220,
        boxShadow: '0 18px 50px rgba(0,0,0,0.15)',
        transformStyle: 'preserve-3d',
        background: '#ffffff20',
        border: '1px solid rgba(255,255,255,0.3)',
        rotateX,
        rotateY,
        transformPerspective: 700,
      }}
    >
      {/* Background layer */}
      <motion.div
        className="absolute inset-0"
        style={{ x: bgX, y: bgY, background: bg }}
      />

      {/* Foreground illustration or Lottie on hover */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        style={{ x: fgX, y: fgY }}
      >
        {isHovered && (lottieData || loadedAnim) ? (
          <Lottie
            animationData={lottieData || loadedAnim}
            loop={lottieLoop}
            autoplay
            style={{ width: '85%', height: '85%', pointerEvents: 'none', ...(lottieStyle || {}) }}
          />
        ) : (
          <motion.div
            // Subtle illustration flutter on hover if no lottie
            animate={isHovered ? { rotate: [0, -1.25, 1.25, 0] } : { rotate: 0 }}
            transition={isHovered ? { duration: 1.6, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.2 }}
            style={{ transformOrigin: '50% 80%' }}
          >
            {fg}
          </motion.div>
        )}
      </motion.div>

      {/* Overlay text */}
      <div className="absolute inset-0 p-5 flex flex-col justify-end bg-gradient-to-t from-black/30 to-transparent">
        <div className="text-white text-xl font-semibold drop-shadow-sm" style={{ fontFamily: 'var(--font-body)' }}>{title}</div>
        {subtitle && <div className="text-white/90 text-xs" style={{ fontFamily: 'var(--font-body)' }}>{subtitle}</div>}
      </div>
    </motion.div>
  );
};

export default RoomPostcard;
