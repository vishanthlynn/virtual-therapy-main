import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Send, X } from 'lucide-react';
import useChatLogic from '../hooks/useChatLogic';

const ChatWindow = ({ onClose }) => {
  const {
    input,
    setInput,
    messages,
    sendMessage,
    handleAction,
    openWelcomeIfEmpty
  } = useChatLogic();

  const bottomRef = useRef(null);
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);
  useEffect(() => { openWelcomeIfEmpty(); }, [openWelcomeIfEmpty]);

  // Basic safe-ish markdown: **bold**, *italic*, [text](url), and raw URLs
  const escapeHtml = (s) => s
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
  const renderMarkdown = (text) => {
    const escaped = escapeHtml(text);
    const withLinks = escaped
      .replace(/\[(.+?)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" class="underline">$1</a>')
      .replace(/(https?:\/\/[^\s]+)/g, '<a href="$1" target="_blank" rel="noopener noreferrer" class="underline">$1</a>')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1<\/strong>')
      .replace(/\*(.+?)\*/g, '<em>$1<\/em>')
      .replace(/\n/g, '<br />');
    return withLinks;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 30, scale: 0.98 }}
      transition={{ duration: 0.28, ease: 'easeOut' }}
      className="fixed z-50 bottom-24 right-6 w-[92vw] max-w-md rounded-2xl overflow-hidden"
      style={{
        boxShadow: '0 24px 80px rgba(0,0,0,0.22)',
        border: '1px solid rgba(255,255,255,0.6)'
      }}
    >
      {/* Header */}
      <div
        className="px-4 py-3 flex items-center justify-between"
        style={{
          background: 'linear-gradient(135deg,#FFF1DF,#F5D0C5)', // sunlight & terracotta
          color: '#3d2f28'
        }}
      >
        <div className="font-semibold" style={{ fontFamily: 'var(--font-heading)' }}>Need a little support? 💬</div>
        <button aria-label="Close" onClick={onClose} className="p-1 rounded-md hover:bg-black/5">
          <X size={18} />
        </button>
      </div>

      {/* Body */}
      <div
        className="bg-white/80 backdrop-blur-sm"
        style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.9), rgba(255,255,255,0.75))' }}
      >
        <div className="max-h-[55vh] overflow-y-auto px-3 py-3 space-y-2">
          {messages.map((m) => (
            <div key={m.id} className={`w-full flex ${m.sender === 'bot' ? 'justify-start' : 'justify-end'}`}>
              <div
                className="px-3 py-2 rounded-2xl text-sm shadow-sm max-w-[82%]"
                style={{
                  background: m.sender === 'bot' ? '#EDE9FE' : '#D1FAE5', // lavender vs mint
                  color: '#1f2937'
                }}
              >
                <div dangerouslySetInnerHTML={{ __html: renderMarkdown(m.text) }} />
                {m.component && (
                  <div className="mt-2">
                    {m.component.type === 'buttons' && (
                      <div className="flex flex-wrap gap-2">
                        {m.component.items.map((b) => (
                          <button
                            key={b.id}
                            onClick={() => handleAction(b)}
                            className="text-xs px-3 py-1.5 rounded-full bg-white/70 hover:bg-white transition border border-black/5"
                          >
                            {b.label}
                          </button>
                        ))}
                      </div>
                    )}
                    {m.component.type === 'link' && (
                      <button
                        onClick={() => handleAction({ action: 'navigate', path: m.component.path })}
                        className="text-xs px-3 py-1.5 rounded-full bg-white/70 hover:bg-white transition border border-black/5"
                      >
                        {m.component.label}
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <form
          className="flex items-center gap-2 p-3 border-t border-black/5"
          onSubmit={(e) => { e.preventDefault(); if (input.trim()) sendMessage(input.trim()); }}
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 bg-white/70 rounded-full px-4 py-2 text-sm outline-none border border-black/5 focus:border-black/10"
            placeholder="Ask a question or share how you feel..."
          />
          <button
            type="submit"
            className="rounded-full p-2 bg-emerald-100 hover:bg-emerald-200 border border-black/5"
            aria-label="Send"
          >
            <Send size={18} />
          </button>
        </form>
      </div>
    </motion.div>
  );
};

export default ChatWindow;