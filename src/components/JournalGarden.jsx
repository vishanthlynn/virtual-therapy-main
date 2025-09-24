import React, { useMemo } from 'react';

const colorFor = (tags = []) => {
  if (tags.includes('positive')) return '#f5d36b';
  if (tags.includes('negative')) return '#7aa7ff';
  return '#9bd3b0';
};

const Flower = ({ x, y, size = 24, color = '#9bd3b0', label }) => {
  const petals = 6;
  const radius = size / 2;
  const petalsArr = Array.from({ length: petals });
  return (
    <g transform={`translate(${x}, ${y})`}>
      {petalsArr.map((_, i) => {
        const angle = (i / petals) * Math.PI * 2;
        const px = Math.cos(angle) * radius;
        const py = Math.sin(angle) * radius;
        return <circle key={i} cx={px} cy={py} r={radius * 0.55} fill={color} opacity={0.85} />;
      })}
      <circle cx={0} cy={0} r={radius * 0.6} fill="#fff7ef" stroke={color} strokeWidth={2} />
      {label && (
        <text x={0} y={radius + 12} textAnchor="middle" fontSize={10} fill="#6b6f6d">{label}</text>
      )}
    </g>
  );
};

const JournalGarden = ({ entries = [] }) => {
  const layout = useMemo(() => {
    const cols = 4;
    const gapX = 140;
    const gapY = 120;
    return entries.map((e, idx) => {
      const row = Math.floor(idx / cols);
      const col = idx % cols;
      const len = Math.min(400, Math.max(60, e.text.length));
      const size = 18 + (len / 400) * 42;
      return {
        x: 80 + col * gapX,
        y: 80 + row * gapY,
        size,
        color: colorFor(e.tags || []),
        label: new Date(e.createdAt).toLocaleDateString()
      };
    });
  }, [entries]);

  const width = 80 + 3 * 140 + 80;
  const rows = Math.ceil(Math.max(1, entries.length) / 4);
  const height = 80 + (rows - 1) * 120 + 140;

  return (
    <div className="rounded-2xl border p-3" style={{ background: 'white', borderColor: '#e5e2da' }}>
      <svg width="100%" viewBox={`0 0 ${width} ${height}`}
        style={{ display: 'block' }}>
        <rect x="0" y="0" width={width} height={height} fill="url(#bg)" />
        <defs>
          <radialGradient id="bg" cx="50%" cy="0%" r="120%">
            <stop offset="0%" stopColor="#f6fbf8" />
            <stop offset="100%" stopColor="#f3f1ec" />
          </radialGradient>
        </defs>
        {layout.map((f, i) => (
          <Flower key={i} x={f.x} y={f.y} size={f.size} color={f.color} label={f.label} />
        ))}
      </svg>
    </div>
  );
};

export default JournalGarden;
