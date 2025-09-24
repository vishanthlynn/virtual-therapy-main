import React from 'react';
import { useNavigate } from 'react-router-dom';

const TherapyBridge = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full" style={{ background: 'linear-gradient(120deg, var(--teal-light), var(--white))' }}>
      <div className="max-w-5xl mx-auto px-6 py-10">
        <h1 className="text-3xl md:text-4xl font-bold mb-6" style={{ color: 'var(--primary-text)' }}>Therapy Bridge</h1>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl p-5 border-2" style={{ background: 'var(--white)', borderColor: 'var(--healing-teal)' }}>
            <div className="font-semibold mb-2" style={{ color: 'var(--primary-text)' }}>Why connect?</div>
            <div className="text-sm" style={{ color: 'var(--secondary-text)' }}>
              Discover licensed therapists who specialize in your needs, languages, and preferences.
            </div>
          </div>

          <div className="rounded-2xl p-5 border-2" style={{ background: 'var(--white)', borderColor: 'var(--healing-teal)' }}>
            <div className="font-semibold mb-2" style={{ color: 'var(--primary-text)' }}>Privacy</div>
            <div className="text-sm" style={{ color: 'var(--secondary-text)' }}>
              You control what to share. Your personal logs remain private unless you choose to share.
            </div>
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          <button
            onClick={() => navigate('/therapists')}
            className="px-5 py-2 rounded-xl font-semibold"
            style={{ background: 'var(--healing-teal)', color: 'var(--white)' }}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--teal-hover)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'var(--healing-teal)')}
          >
            View Therapists
          </button>
          <button
            className="px-5 py-2 rounded-xl font-semibold border-2"
            style={{ background: 'var(--white)', color: 'var(--healing-teal)', borderColor: 'var(--healing-teal)' }}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--teal-light)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'var(--white)')}
          >
            Therapist List (Download)
          </button>
        </div>

        <div className="mt-8 rounded-2xl p-5" style={{ background: 'var(--warm-coral)', color: 'var(--white)' }}>
          <div className="font-semibold">Emergency Helpline</div>
          <div>If you’re in immediate danger or crisis, call <span className="font-bold">988</span> (US) or your local emergency number.</div>
        </div>
      </div>
    </div>
  );
};

export default TherapyBridge;


