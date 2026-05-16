import { useState, useRef, useEffect, useCallback } from 'react';
import Sidebar from './components/Sidebar';
import ChatMessage, { Message } from './components/ChatMessage';
import TypingIndicator from './components/TypingIndicator';
import GavelAnimation from './components/GavelAnimation';

// Fallback local implementation for getGeminiVerdict when utils/gemini is unavailable.
// Returns a simulated verdict. Replace with real API call in production.
async function getGeminiVerdict(confession: string): Promise<{ text: string; severity?: "moderate" | "minor" | "serious" | "grave" }>{
  // simple heuristic for severity
  const lower = confession.toLowerCase();
  let severity: "moderate" | "minor" | "serious" | "grave" = 'minor';
  if (lower.includes('kill') || lower.includes('murder') || lower.includes('stab')) severity = 'grave';
  else if (lower.includes('steal') || lower.includes('rob')) severity = 'serious';
  else severity = 'minor';

  // simulated processing delay
  await new Promise((res) => setTimeout(res, 600));

  const text = `After reviewing the described actions, the AI judge finds the conduct to be ${severity}. Relevant IPC sections may apply; this is for educational purposes only.`;
  return { text, severity };
}

const VIDEO_URL = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260508_064209_0cb7d815-ff61-4caa-a6d5-bbff145ab272.mp4';

interface ChatSession {
  id: string;
  title: string;
  time: string;
}

export default function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showGavel, setShowGavel] = useState(false);
  const [pendingVerdict, setPendingVerdict] = useState<Message | null>(null);
  const [caseNumber, setCaseNumber] = useState(1);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const hasMessages = messages.length > 0;

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, scrollToBottom]);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 200) + 'px';
    }
  }, [input]);

  const handleGavelComplete = useCallback(() => {
    setShowGavel(false);
    if (pendingVerdict) {
      setMessages((prev) => [...prev, pendingVerdict]);
      setPendingVerdict(null);
      setIsTyping(false);
    }
  }, [pendingVerdict]);

  const processConfession = useCallback(
    async (confession: string) => {
      const userMessage: Message = {
        id: `user-${Date.now()}`,
        type: 'user',
        text: confession,
        timestamp: new Date(),
      };

      const systemMessage: Message = {
        id: `case-${Date.now()}`,
        type: 'system',
        text: `Case No. GAI/${caseNumber}/2025 — Registered`,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, userMessage, systemMessage]);

      if (caseNumber === 1) {
        const shortTitle = confession.length > 35 ? confession.slice(0, 35) + '...' : confession;
        setSessions((prev) => [
          { id: `session-${Date.now()}`, title: shortTitle, time: 'Now' },
          ...prev,
        ]);
      }

      setCaseNumber((prev) => prev + 1);
      setIsTyping(true);

      try {
        const { text, severity } = await getGeminiVerdict(confession);

        const judgeMessage: Message = {
          id: `judge-${Date.now()}`,
          type: 'judge',
          text,
          timestamp: new Date(),
          severity,
        };

        setPendingVerdict(judgeMessage);
        setShowGavel(true);
      } catch (err) {
        console.error('Gemini API error:', err);
        const errorMessage: Message = {
          id: `judge-${Date.now()}`,
          type: 'judge',
          text: 'The court regrets to inform you that a technical disruption has occurred. The AI judge is temporarily unavailable.\n\nPlease check your internet connection and try again.',
          timestamp: new Date(),
          severity: undefined,
        };
        setMessages((prev) => [...prev, errorMessage]);
        setIsTyping(false);
      }
    },
    [caseNumber]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isTyping) return;
    setInput('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
    processConfession(trimmed);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const handleNewChat = () => {
    setMessages([]);
    setCaseNumber(1);
  };

  return (
    <div className="flex h-screen bg-surface relative">
      {/* ── VIDEO BACKGROUND ── */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <video
          autoPlay
          loop
          muted
          playsInline
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
            hasMessages ? 'opacity-10' : 'opacity-30'
          }`}
        >
          <source src={VIDEO_URL} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/80 to-surface/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-surface/90 via-transparent to-surface/90" />
      </div>

      {/* ── SIDEBAR ── */}
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onNewChat={handleNewChat}
        sessions={sessions}
      />

      {/* ── MAIN PANEL ── */}
      <div className="flex-1 flex flex-col min-w-0 relative z-10">
        {/* Top bar */}
        <header className="h-11 flex items-center justify-between px-3 md:px-4 border-b border-border-light/40 bg-surface/70 backdrop-blur-xl flex-shrink-0">
          <div className="flex items-center gap-1">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-1.5 rounded-lg hover:bg-surface-secondary transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 text-text-secondary" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
              </svg>
            </button>
            <span className="text-[13px] font-medium text-text-secondary px-2">GavelAI</span>
          </div>

          <button
            onClick={handleNewChat}
            className="p-1.5 rounded-lg hover:bg-surface-secondary transition-colors"
            title="New chat"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5 text-text-secondary" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M12 20h9M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </header>

        {/* Chat area */}
        <main className="flex-1 overflow-y-auto">
          {!hasMessages && !isTyping ? (
            <div className="h-full flex flex-col items-center justify-center px-4 relative">
              <div className="text-center relative z-10">
                <div className="mb-5">
                  <span className="text-5xl drop-shadow-lg">⚖️</span>
                </div>
                <h1 className="text-[26px] font-semibold text-text-primary mb-2 drop-shadow-sm">
                  What would you like to confess?
                </h1>
                <p className="text-[15px] text-text-secondary max-w-md mx-auto leading-relaxed">
                  Describe any action and I'll deliver a verdict under Indian law — citing IPC sections, punishments, and bail info.
                </p>
              </div>
            </div>
          ) : (
            <div className="max-w-3xl mx-auto px-4 md:px-6 py-4 space-y-1">
              {messages.map((msg) => (
                <ChatMessage key={msg.id} message={msg} />
              ))}
              {isTyping && <TypingIndicator />}
              <div ref={messagesEndRef} className="h-4" />
            </div>
          )}
        </main>

        {/* ── INPUT ── */}
        <div className="flex-shrink-0 px-3 md:px-4 pb-3 md:pb-4 pt-2 relative z-10">
          <div className="max-w-3xl mx-auto">
            <form
              onSubmit={handleSubmit}
              className="relative bg-input-bg/80 backdrop-blur-md border border-border-light rounded-2xl focus-within:border-border-main transition-colors duration-200"
            >
              <textarea
                ref={textareaRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="State your confession..."
                disabled={isTyping}
                rows={1}
                className="w-full resize-none px-4 pt-3.5 pb-12 text-[15px] text-text-primary placeholder-text-tertiary/50 bg-transparent focus:outline-none disabled:opacity-40 leading-relaxed"
                style={{ maxHeight: '200px' }}
              />

              <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between">
                <div className="flex items-center gap-0.5">
                  <button
                    type="button"
                    className="p-1.5 rounded-lg hover:bg-surface-tertiary transition-colors text-text-tertiary"
                    title="Attach file"
                  >
                    <svg viewBox="0 0 24 24" className="w-4.5 h-4.5" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66l-9.2 9.19a2 2 0 01-2.83-2.83l8.49-8.48" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={!input.trim() || isTyping}
                  className={`p-2 rounded-xl transition-all duration-200 ${
                    input.trim() && !isTyping
                      ? 'bg-text-primary text-surface hover:opacity-80'
                      : 'bg-surface-tertiary text-text-tertiary/30 cursor-not-allowed'
                  }`}
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 19V5M5 12l7-7 7 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
            </form>

            <p className="text-center text-[11px] text-text-tertiary/40 mt-2.5">
              GavelAI provides educational information about Indian law. Not real legal advice.
            </p>
          </div>
        </div>
      </div>

      {/* Gavel Animation */}
      <GavelAnimation show={showGavel} onComplete={handleGavelComplete} />
    </div>
  );
}