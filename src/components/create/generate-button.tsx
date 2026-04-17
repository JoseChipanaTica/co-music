function WaveformSpinner() {
  return (
    <span className="flex items-end gap-0.5 h-4">
      {[0, 1, 2, 3].map((i) => (
        <span
          key={i}
          className="block w-0.5 bg-current rounded-full animate-bounce"
          style={{
            height: `${8 + i * 3}px`,
            animationDelay: `${i * 0.12}s`,
            animationDuration: "0.7s",
          }}
        />
      ))}
    </span>
  );
}

interface GenerateButtonProps {
  canGenerate: boolean;
  isGenerating: boolean;
  onClick: () => void;
}

export function GenerateButton({
  canGenerate,
  isGenerating,
  onClick,
}: GenerateButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={!canGenerate || isGenerating}
      style={{ height: "52px" }}
      className={`w-full rounded-xl text-[11px] font-mono tracking-[0.2em] uppercase transition-all duration-300 flex items-center justify-center gap-3 ${
        canGenerate && !isGenerating
          ? "bg-amber-400 text-black hover:bg-amber-300 shadow-lg shadow-amber-400/20 hover:shadow-amber-400/35 active:scale-[0.99]"
          : "bg-white/[0.04] text-zinc-700 cursor-not-allowed border border-white/[0.05]"
      }`}
    >
      {isGenerating ? (
        <>
          <WaveformSpinner />
          <span>Composing track…</span>
        </>
      ) : (
        <>
          <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor">
            <circle cx="8" cy="8" r="3.5" />
            <circle
              cx="8"
              cy="8"
              r="6.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            />
          </svg>
          Generate Track
        </>
      )}
    </button>
  );
}
