import React from 'react';

const JournalEditor = ({ value, onChange, placeholder }) => {
  return (
    <div className="rounded-2xl p-2" style={{ background: '#faf7f2', border: '1px solid #e5e2da' }}>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full min-h-[320px] rounded-xl p-4 outline-none shadow-inner"
        style={{
          background: 'linear-gradient(#ffffff, #ffffff), url(https://images.unsplash.com/photo-1501004318641-b39e6451bec6?q=80&w=1200&auto=format&fit=crop)',
          backgroundBlendMode: 'overlay',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          border: '2px solid #e5e2da',
          color: '#1d3b2a'
        }}
        placeholder={placeholder}
      />
    </div>
  );
};

export default JournalEditor;


