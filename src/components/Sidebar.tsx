import { useState } from 'react';

interface ChatSession {
  id: string;
  title: string;
  time: string;
}

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onNewChat: () => void;
  sessions: ChatSession[];
}

export default function Sidebar({ isOpen, onClose, onNewChat, sessions }: SidebarProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed lg:static top-0 left-0 z-50 h-full w-[260px] bg-sidebar flex flex-col transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* New Chat */}
        <div className="p-3">
          <button
            onClick={() => {
              onNewChat();
              onClose();
            }}
            className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-text-inverse/80 hover:bg-sidebar-hover transition-colors duration-150 text-sm"
          >
            <svg viewBox="0 0 24 24" className="w-4.5 h-4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
            <span className="font-medium">New chat</span>
          </button>
        </div>

        {/* Sessions */}
        <div className="flex-1 overflow-y-auto sidebar-scroll px-2 pb-2">
          {sessions.length > 0 && (
            <div className="mb-2">
              <p className="px-3 py-1.5 text-[11px] font-medium text-text-inverse/25 uppercase tracking-wider">
                Recent
              </p>
              {sessions.map((session) => (
                <div
                  key={session.id}
                  onMouseEnter={() => setHoveredId(session.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className="group flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-text-inverse/55 hover:text-text-inverse/80 hover:bg-sidebar-hover cursor-pointer transition-colors duration-150 mb-0.5"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4 flex-shrink-0 opacity-40" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="truncate flex-1">{session.title}</span>
                  {hoveredId === session.id && (
                    <span className="text-[10px] text-text-inverse/25">{session.time}</span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Bottom */}
        <div className="border-t border-sidebar-border p-3">
          <div className="px-3 py-2">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
                <span className="text-accent text-sm font-bold">G</span>
              </div>
              <div>
                <p className="text-[13px] font-medium text-text-inverse/75">GavelAI</p>
                <p className="text-[10px] text-text-inverse/30">Indian Law · Educational</p>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
