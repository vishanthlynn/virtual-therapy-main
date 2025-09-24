import React from 'react';

const StoryList = ({ stories = [] }) => {
  return (
    <div className="grid md:grid-cols-2 gap-4">
      {stories.map((s) => (
        <div key={s.id} className="rounded-xl p-4 border transition" style={{ background: 'var(--white)', borderColor: 'var(--coral-light)' }}>
          <div className="font-semibold mb-1" style={{ color: 'var(--primary-text)' }}>{s.title || 'Untitled'}</div>
          <div className="text-sm mb-2" style={{ color: 'var(--secondary-text)' }}>{s.text}</div>
          <div className="text-xs" style={{ color: 'var(--muted-text)' }}>by {s.author || 'Anonymous'}</div>
        </div>
      ))}
      {stories.length === 0 && (
        <div className="text-sm" style={{ color: 'var(--muted-text)' }}>No stories yet.</div>
      )}
    </div>
  );
};

export default StoryList;


