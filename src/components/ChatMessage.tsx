import { useEffect, useState } from 'react';

export interface Message {
  id: string;
  type: 'user' | 'judge' | 'system';
  text: string;
  timestamp: Date;
  severity?: 'minor' | 'moderate' | 'serious' | 'grave';
}

interface ChatMessageProps {
  message: Message;
}

function formatText(text: string) {
  const lines = text.split('\n');
  return lines.map((line, i) => {
    if (line.includes('━━━')) {
      const cleaned = line.replace(/\*\*/g, '').replace(/━━━/g, '').trim();
      return (
        <div key={i} className="mt-5 mb-2.5 first:mt-0">
          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-border-light" />
            <span className="text-[10px] font-semibold tracking-[0.15em] uppercase text-text-tertiary">
              {cleaned}
            </span>
            <div className="h-px flex-1 bg-border-light" />
          </div>
        </div>
      );
    }

    let formatted = line.replace(
      /\*\*(.*?)\*\*/g,
      '<strong class="text-text-primary font-semibold">$1</strong>'
    );
    formatted = formatted.replace(
      /\*(.*?)\*/g,
      '<em class="text-text-tertiary text-[13px]">$1</em>'
    );

    if (formatted.startsWith('•')) {
      const content = formatted.substring(1).trim();
      return (
        <div key={i} className="flex items-start gap-2.5 ml-1 my-1.5">
          <span className="text-accent mt-1 text-[8px]">●</span>
          <span
            className="text-text-secondary text-[15px] leading-relaxed"
            dangerouslySetInnerHTML={{ __html: content }}
          />
        </div>
      );
    }
    if (formatted.trim() === '') {
      return <div key={i} className="h-2.5" />;
    }
    return (
      <p
        key={i}
        className="text-[15px] leading-[1.75] text-text-secondary"
        dangerouslySetInnerHTML={{ __html: formatted }}
      />
    );
  });
}

export default function ChatMessage({ message }: ChatMessageProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 50);
    return () => clearTimeout(timer);
  }, []);

  const severityConfig = {
    minor: { color: 'bg-severity-minor', label: 'Minor Offence' },
    moderate: { color: 'bg-severity-moderate', label: 'Moderate Offence' },
    serious: { color: 'bg-severity-serious', label: 'Serious Offence' },
    grave: { color: 'bg-severity-grave', label: 'Grave Offence' },
  };

  // SYSTEM
  if (message.type === 'system') {
    return (
      <div className={`flex justify-center py-3 transition-all duration-400 ${visible ? 'opacity-100' : 'opacity-0'}`}>
        <div className="flex items-center gap-2.5 text-[11px] text-text-tertiary/70">
          <div className="h-px w-10 bg-border-light/50" />
          <span className="tracking-wide">{message.text}</span>
          <div className="h-px w-10 bg-border-light/50" />
        </div>
      </div>
    );
  }

  // USER
  if (message.type === 'user') {
    return (
      <div className={`transition-all duration-400 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>
        <div className="bg-user-bg rounded-2xl px-5 py-3.5">
          <div className="max-w-3xl mx-auto">
            <p className="text-[15px] leading-relaxed text-text-primary">{message.text}</p>
          </div>
        </div>
      </div>
    );
  }

  // JUDGE
  const sev = message.severity ? severityConfig[message.severity] : null;

  return (
    <div className={`transition-all duration-500 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'}`}>
      <div className="py-3">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="flex items-center gap-2.5 mb-3">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-accent to-accent-light flex items-center justify-center">
              <span className="text-white text-[11px] font-bold">G</span>
            </div>
            <span className="text-[13px] font-semibold text-text-primary">GavelAI</span>
            {sev && (
              <span className={`inline-flex items-center gap-1.5 text-[10px] font-semibold text-white/90 px-2 py-0.5 rounded-full ${sev.color}`}>
                {sev.label}
              </span>
            )}
          </div>

          {/* Body */}
          <div className="pl-[38px]">
            <div className="space-y-0.5">{formatText(message.text)}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
