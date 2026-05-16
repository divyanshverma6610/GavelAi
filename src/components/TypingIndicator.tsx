export default function TypingIndicator() {
  return (
    <div className="py-3 animate-fade-in">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-2.5 mb-3">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-accent to-accent-light flex items-center justify-center">
            <span className="text-white text-[11px] font-bold">G</span>
          </div>
          <span className="text-[13px] font-semibold text-text-primary">GavelAI</span>
        </div>

        <div className="pl-[38px]">
          <div className="flex items-center gap-1.5">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="w-1.5 h-1.5 rounded-full bg-text-tertiary"
                style={{
                  animation: `dotBounce 1.4s ease-in-out ${i * 0.16}s infinite`,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
