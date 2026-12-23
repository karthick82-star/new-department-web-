import { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageSquare, RotateCcw, X } from 'lucide-react';
import { AEO_FAQS, SITE_INFO } from '../../data/departmentData';

const QUICK_QUESTIONS = [
  ...AEO_FAQS.map((item, idx) => ({ id: idx + 1, q: item.q, a: item.a })),
  {
    id: 8,
    q: 'What career opportunities exist after B.Sc Cyber Security?',
    a: 'Graduates can pursue roles such as Cyber Security Analyst, SOC Analyst, Ethical Hacker, Network Security Engineer, Information Security Officer, and Digital Forensics Investigator.',
  },
];

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      sender: 'bot',
      text: `Welcome to the ${SITE_INFO.fullTitle} Help Desk. Select a question below for instant department information.`,
    },
  ]);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleSelectQuestion = (question) => {
    setMessages((prev) => [
      ...prev,
      { id: `${Date.now()}-u`, sender: 'user', text: question.q },
      { id: `${Date.now()}-b`, sender: 'bot', text: question.a },
    ]);
  };

  const handleReset = () => {
    setMessages([
      {
        id: 'welcome',
        sender: 'bot',
        text: `Welcome to the ${SITE_INFO.fullTitle} Help Desk. Select a question below for instant department information.`,
      },
    ]);
  };

  const lastUserMsg = [...messages].reverse().find((m) => m.sender === 'user');
  const availableQuestions = QUICK_QUESTIONS.filter((q) => q.q !== lastUserMsg?.text);

  return (
    <div style={{ position: 'fixed', bottom: '20px', right: '20px', zIndex: 999 }}>
      <motion.button
        type="button"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? 'Close Department Help Desk' : 'Open Department Help Desk'}
        aria-expanded={isOpen}
        title="Department Help Desk"
        style={{
          width: '48px',
          height: '48px',
          borderRadius: '12px',
          backgroundColor: '#9333EA',
          color: '#FFFFFF',
          border: '1px solid #6B21A8',
          boxShadow: '0 6px 20px rgba(107, 33, 168, 0.25)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
        }}
      >
        {isOpen ? <X size={20} /> : <MessageSquare size={20} />}
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-label="Department Information Assistant"
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            style={{
              position: 'absolute',
              bottom: '60px',
              right: 0,
              width: 'min(360px, calc(100vw - 36px))',
              height: '480px',
              backgroundColor: '#FFFFFF',
              border: '1px solid #D1CBD8',
              borderRadius: '10px',
              boxShadow: '0 6px 18px rgba(24, 21, 31, 0.08)',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
              transformOrigin: 'bottom right',
            }}
          >
            {/* Header */}
            <div
              style={{
                backgroundColor: '#FFFFFF',
                borderBottom: '1px solid #D1CBD8',
                padding: '14px 16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#18151F' }}>
                  EASC Department Help Desk
                </div>
                <div style={{ fontSize: '0.72rem', color: '#6B21A8', fontWeight: 600 }}>
                  Admissions &amp; Programme Information
                </div>
              </div>

              <div style={{ display: 'flex', gap: '6px' }}>
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Reset conversation"
                  title="Reset"
                  style={{
                    width: '30px',
                    height: '30px',
                    borderRadius: '6px',
                    border: '1px solid #D1CBD8',
                    backgroundColor: '#F8F7FA',
                    color: '#55515D',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                  }}
                >
                  <RotateCcw size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close assistant"
                  title="Close"
                  style={{
                    width: '30px',
                    height: '30px',
                    borderRadius: '6px',
                    border: '1px solid #D1CBD8',
                    backgroundColor: '#F8F7FA',
                    color: '#55515D',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                  }}
                >
                  <X size={15} />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div
              style={{
                flex: 1,
                padding: '16px',
                overflowY: 'auto',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                backgroundColor: '#F8F7FA',
              }}
            >
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.18 }}
                  style={{
                    maxWidth: '86%',
                    alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                    backgroundColor: msg.sender === 'user' ? '#9333EA' : '#FFFFFF',
                    color: msg.sender === 'user' ? '#FFFFFF' : '#18151F',
                    border: msg.sender === 'user' ? 'none' : '1px solid #D1CBD8',
                    borderRadius: '10px',
                    padding: '10px 13px',
                    fontSize: '0.84rem',
                    lineHeight: 1.55,
                  }}
                >
                  {msg.text}
                </motion.div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Questions List */}
            <div
              style={{
                padding: '12px 14px',
                backgroundColor: '#FFFFFF',
                borderTop: '1px solid #D1CBD8',
              }}
            >
              <div
                style={{
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: '#55515D',
                  marginBottom: '8px',
                }}
              >
                Common Questions
              </div>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                  maxHeight: '132px',
                  overflowY: 'auto',
                }}
              >
                {availableQuestions.map((q) => (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => handleSelectQuestion(q)}
                    style={{
                      textAlign: 'left',
                      padding: '7px 11px',
                      borderRadius: '10px',
                      border: '1px solid #D1CBD8',
                      backgroundColor: '#F8F7FA',
                      color: '#18151F',
                      fontSize: '0.78rem',
                      fontWeight: 500,
                      cursor: 'pointer',
                    }}
                  >
                    {q.q}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
