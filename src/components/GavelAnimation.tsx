import { useEffect, useState } from 'react';

interface GavelAnimationProps {
  show: boolean;
  onComplete: () => void;
}

export default function GavelAnimation({ show, onComplete }: GavelAnimationProps) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (!show) {
      setPhase(0);
      return;
    }

    const timers = [
      setTimeout(() => setPhase(1), 100),
      setTimeout(() => setPhase(2), 500),
      setTimeout(() => setPhase(3), 900),
      setTimeout(() => setPhase(4), 1300),
      setTimeout(() => {
        setPhase(0);
        onComplete();
      }, 1800),
    ];

    return () => timers.forEach(clearTimeout);
  }, [show, onComplete]);

  if (!show || phase === 0) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div className="text-center">
        <div
          className={`text-7xl md:text-8xl transition-all duration-300 ${
            phase === 2 ? 'scale-125' : phase === 3 ? 'scale-110' : 'scale-100'
          }`}
          style={{
            animation: phase === 2 || phase === 3 ? 'gavelSwing 0.6s ease-out' : 'none',
          }}
        >
          ⚖️
        </div>

        <div
          className={`mt-5 transition-all duration-400 ${
            phase >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <p className="text-xl md:text-2xl font-semibold text-text-primary tracking-wide">
            Order in the Court
          </p>
          <p className="mt-1.5 text-sm text-text-tertiary">
            Delivering judgment...
          </p>
        </div>

        <div
          className={`mt-6 mx-auto h-1 bg-surface-tertiary rounded-full overflow-hidden w-48 transition-opacity duration-300 ${
            phase >= 2 ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div
            className="h-full bg-accent rounded-full transition-all duration-1000 ease-out"
            style={{ width: phase >= 4 ? '100%' : phase >= 3 ? '65%' : '30%' }}
          />
        </div>
      </div>
    </div>
  );
}
