import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { hasGeminiKey, generateGuideCompletion } from '../lib/geminiClient';

// Simple ID helper
const uid = () => Math.random().toString(36).slice(2) + Date.now().toString(36);

const CRISIS_KEYWORDS = [
  'suicide', 'self harm', 'self-harm', 'kill myself', 'hopeless', 'unsafe', 'help me', 'ending it'
];

const NAV_KEYWORDS = {
  journal: '/journal',
  journaling: '/journal',
  retreat: '/retreat',
  meditate: '/retreat',
  library: '/library',
  books: '/library',
  story: '/stories',
  stories: '/stories',
  therapy: '/therapists',
  therapist: '/therapists',
  therapists: '/therapists',
  music: '/music'
};

const FAQ = [
  {
    keys: ['how do i use the garden', 'garden'],
    answer:
      "The Garden feature is evolving. For a calm reset, the Retreat Room offers 2-minute pauses. If you'd like daily reflection, the Journaling Desk is a wonderful alternative."
  },
  {
    keys: ['how do i talk to a therapist', 'find therapist', 'therapy help'],
    answer:
      'You can explore a list of caring professionals in the Therapy Bridge. When you feel ready, I can take you there.'
  },
];

export default function useChatLogic() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [lang, setLang] = useState('en'); // 'en' | 'hi-latn' (Hinglish)
  const idleRef = useRef(null);

  const addBot = useCallback((text, component) => {
    setMessages((prev) => [...prev, { id: uid(), text, sender: 'bot', component: component || null }]);
  }, []);
  const addUser = useCallback((text) => {
    setMessages((prev) => [...prev, { id: uid(), text, sender: 'user', component: null }]);
  }, []);

  const openWelcomeIfEmpty = useCallback(() => {
    if (messages.length === 0) {
      addBot(
        lang === 'en'
          ? "Hello! I'm your Sanctuary Guide. How can I help you today?"
          : "Namaste! Main aapka Sanctuary Guide hoon. Aaj main kaise madad kar sakta/sakti hoon?",
        {
          type: 'buttons',
          items: [
            { id: 'mood', label: lang === 'en' ? 'How are you feeling?' : 'Aap kaise mehsoos kar rahe ho?', action: 'mood' },
            { id: 'navigate', label: lang === 'en' ? 'Navigate to a Room' : 'Kisi Room par chalein', action: 'navigate-choices' },
            { id: 'ask', label: lang === 'en' ? 'Ask a question' : 'Koi sawaal poochhein', action: 'ask' },
            { id: 'lang', label: lang === 'en' ? 'Change language' : 'Bhasha badlein', action: 'language' },
          ],
        }
      );
    }
  }, [messages.length, addBot, lang]);

  // Idle encouragement after 60s of no activity when window open
  const resetIdleTimer = useCallback(() => {
    if (idleRef.current) clearTimeout(idleRef.current);
    idleRef.current = setTimeout(() => {
      addBot(
        lang === 'en'
          ? 'Remember, even a single deep breath can make a difference. 💙'
          : 'Yaad rahe, ek gehri saans bhi farq laa sakti hai. 💙'
      );
    }, 60000);
  }, [addBot, lang]);

  useEffect(() => {
    resetIdleTimer();
    return () => { if (idleRef.current) clearTimeout(idleRef.current); };
  }, [messages, resetIdleTimer]);

  const crisisCheck = useCallback((text) => {
    const lower = text.toLowerCase();
    return CRISIS_KEYWORDS.some((k) => lower.includes(k));
  }, []);

  const handleAction = useCallback((action) => {
    // Button actions
    if (action.action === 'language') {
      addBot(lang === 'en' ? 'Choose a language:' : 'Bhasha chunniye:', {
        type: 'buttons',
        items: [
          { id: 'lang-en', label: 'English', action: 'set-lang', value: 'en' },
          { id: 'lang-hi', label: 'Hinglish (beta)', action: 'set-lang', value: 'hi-latn' },
        ],
      });
      return;
    }
    if (action.action === 'set-lang') {
      setLang(action.value === 'hi-latn' ? 'hi-latn' : 'en');
      addBot(action.value === 'hi-latn' ? 'Language set to Hinglish.' : 'Language set to English.');
      return;
    }
    if (action.action === 'mood') {
      addBot('Thanks for sharing. How are you feeling right now?', {
        type: 'buttons',
        items: [
          { id: 'mood-happy', label: '😊 Happy', action: 'mood-happy' },
          { id: 'mood-okay', label: '😐 Okay', action: 'mood-okay' },
          { id: 'mood-sad', label: '😔 Sad', action: 'mood-sad' },
          { id: 'mood-anxious', label: '😰 Anxious', action: 'mood-anxious' },
        ],
      });
      return;
    }
    if (action.action?.startsWith('mood-')) {
      const mood = action.action.split('-')[1];
      if (mood === 'sad' || mood === 'anxious') {
        addBot(
          lang === 'en'
            ? "It's okay to feel that way. Sometimes a moment of quiet can help. The Retreat Room is a wonderful place for a 2-minute pause."
            : 'Aisa mehsoos karna theek hai. Kabhi-kabhi do minute ki shaanti madad karti hai. Retreat Room is waqt ke liye accha hai.',
          { type: 'link', path: '/retreat', label: lang === 'en' ? 'Take me to the Retreat Room' : 'Retreat Room par chalein' }
        );
      } else {
        addBot(
          lang === 'en'
            ? "That's wonderful to hear! A great time to visit the Journaling Desk is when you're feeling clear-headed, to capture those positive thoughts."
            : 'Bahut badhiya! Jab mann halka ho, Journaling Desk par ache vichaar likhna faaydemand hota hai.',
          { type: 'link', path: '/journal', label: lang === 'en' ? 'Go to Journaling Desk' : 'Journaling Desk par chalein' }
        );
      }
      return;
    }
    if (action.action === 'navigate-choices') {
      addBot('Where would you like to go?', {
        type: 'buttons',
        items: [
          { id: 'nav-journal', label: 'Journal', action: 'navigate', path: '/journal' },
          { id: 'nav-retreat', label: 'Retreat', action: 'navigate', path: '/retreat' },
          { id: 'nav-library', label: 'Library', action: 'navigate', path: '/library' },
          { id: 'nav-stories', label: 'Story Room', action: 'navigate', path: '/stories' },
          { id: 'nav-therapy', label: 'Therapy Bridge', action: 'navigate', path: '/therapists' },
          { id: 'nav-music', label: 'Music Room', action: 'navigate', path: '/music' },
        ],
      });
      return;
    }
    if (action.action === 'navigate' && action.path) {
      navigate(action.path);
      addBot(lang === 'en' ? 'On our way. I’ll be right here if you need me.' : 'Chaliye! Main yahin hoon, jab bhi zaroorat ho.');
      return;
    }
    if (action.action === 'ask') {
      addBot(lang === 'en' ? 'Ask me anything about the app or share how you feel. I’m here.' : 'App ke baare mein kuch bhi poochhiye, ya apna ehsaas bataiye. Main yahin hoon.');
      return;
    }
  }, [addBot, navigate]);

  const sendMessage = useCallback(async (text) => {
    addUser(text);

    // Crisis check first
    if (crisisCheck(text)) {
      addBot(
        lang === 'en'
          ? 'It sounds like you are going through a very difficult time. Please know that immediate help is available. Here are some resources that can support you right now:'
          : 'Lagta hai aap mushkil samay se guzar rahe hain. Turant madad uplabdh hai. Yeh kuch sahayta ke resources hain:'
      );
      addBot(lang === 'en' ? 'India Helpline: AASRA 24x7: +91 9820466726 | iCall: +91 9152987821' : 'India Helpline: AASRA 24x7: +91 9820466726 | iCall: +91 9152987821');
      addBot(lang === 'en' ? 'If you can, consider reaching out to someone you trust nearby.' : 'Yadi sambhav ho, kisi vishwasniya vyakti se turant baat kijiye.');
      addBot(
        lang === 'en' ? 'Would you like to see therapists available here?' : 'Kya aap yahaan therapi ke vikalp dekhna chahenge?',
        { type: 'link', path: '/therapists', label: lang === 'en' ? 'Go to Therapy Bridge' : 'Therapy Bridge kholiye' }
      );
      return;
    }

    const lower = text.toLowerCase();

    // Navigation intent: look for keywords after phrases like "go to", "open", etc.
    const navIntent = Object.keys(NAV_KEYWORDS).find((k) => lower.includes(k));
    if (/(go to|open|take me to|navigate|head to)/.test(lower) && navIntent) {
      const path = NAV_KEYWORDS[navIntent];
      addBot(
        lang === 'en'
          ? `Of course! Let's head to the ${navIntent.charAt(0).toUpperCase() + navIntent.slice(1)}.`
          : `Bilkul! ${navIntent.charAt(0).toUpperCase() + navIntent.slice(1)} par chalte hain.`,
        { type: 'link', path, label: lang === 'en' ? `Take me to the ${navIntent.charAt(0).toUpperCase() + navIntent.slice(1)}` : `${navIntent.charAt(0).toUpperCase() + navIntent.slice(1)} kholiye` }
      );
      return;
    }

    // FAQ
    const faqHit = FAQ.find((f) => f.keys.some((k) => lower.includes(k)));
    if (faqHit) {
      addBot(faqHit.answer);
      if (faqHit.keys.includes('therapy help') || faqHit.keys.includes('how do i talk to a therapist')) {
        addBot('Would you like to visit the Therapy Bridge now?', { type: 'link', path: '/therapists', label: 'Open Therapy Bridge' });
      }
      return;
    }

    // Attempt AI fallback if a Gemini key is present
    if (hasGeminiKey()) {
      const systemPrompt = (
        lang === 'en'
          ? `You are the Sanctuary Guide, a warm, calm, culturally aware companion for Indian students.
- Be empathetic, brief, and supportive.
- Avoid clinical diagnosis or medical advice.
- If you detect crisis intent, advise immediate help (but our app already handles critical escalation before this call).
- Suggest one actionable next step and, when appropriate, a room: Journal (/journal), Retreat (/retreat), Library (/library), Story Room (/stories), Therapy Bridge (/therapists), Music (/music).
- Keep tone friendly and human, use simple English.`
          : `Aap Sanctuary Guide hain: naram, shaant, aur samvedansheel. Hindi-English (Hinglish) milakar, chhote aur sahayak uttar dein. Medical salaah ya diagnosis na dein. Aasan agla kadam batayein aur zarurat par sahi room suggest karein. Tone dosti bhara ho.`
      );
      const ai = await generateGuideCompletion({ systemPrompt, userText: text });
      if (ai && ai.trim()) {
        addBot(ai.trim());
        return;
      }
    }

    // Fallback gentle answer
    addBot(
      lang === 'en'
        ? "Thank you for sharing. I can help you find a space that fits. Try 'navigate' to see options, or tell me how you're feeling."
        : "Shukriya share karne ke liye. Main aapko sahi space tak le ja sakta/sakti hoon. 'navigate' likhkar options dekhein, ya batayein kaisa mehsoos ho raha hai."
    );
  }, [addUser, addBot, crisisCheck]);

  return {
    input,
    setInput,
    messages,
    sendMessage,
    handleAction,
    openWelcomeIfEmpty,
  };
}