import React, { useEffect, useRef } from 'react';

const Starlight = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const stars = Array.from({ length: 120 }).map(() => ({
      x: Math.random(), y: Math.random(), r: Math.random() * 1.2 + 0.3, a: Math.random() * Math.PI * 2
    }));
    const resize = () => {
      const { clientWidth, clientHeight } = canvas;
      canvas.width = clientWidth * dpr;
      canvas.height = clientHeight * dpr;
      ctx.scale(dpr, dpr);
    };
    resize();
    const tick = () => {
      const { clientWidth: w, clientHeight: h } = canvas;
      ctx.clearRect(0, 0, w, h);
      stars.forEach((s) => {
        s.a += 0.02;
        const alpha = 0.5 + Math.sin(s.a) * 0.5;
        ctx.globalAlpha = alpha;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;
      requestAnimationFrame(tick);
    };
    const id = requestAnimationFrame(tick);
    window.addEventListener('resize', resize);
    return () => { cancelAnimationFrame(id); window.removeEventListener('resize', resize); };
  }, []);

  return (
    <div className="rounded-2xl border overflow-hidden" style={{ background: 'linear-gradient(180deg,#0b1020,#12193a)', borderColor: '#1f2a44' }}>
      <canvas ref={canvasRef} className="w-full h-[260px]" />
    </div>
  );
};

export default Starlight;
