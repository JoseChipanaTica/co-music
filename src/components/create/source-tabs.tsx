export type Mode = "text" | "image";

interface SourceTabsProps {
  mode: Mode;
  onModeChange: (mode: Mode) => void;
}

export function SourceTabs({ mode, onModeChange }: SourceTabsProps) {
  return (
    <div className="flex rounded-xl overflow-hidden border border-white/[0.07] bg-white/[0.02]">
      {(["text", "image"] as const).map((m, i) => (
        <button
          key={m}
          onClick={() => onModeChange(m)}
          className={`flex-1 py-3 text-[11px] font-mono tracking-[0.15em] uppercase transition-all duration-200 relative ${
            mode === m
              ? "text-amber-400 bg-amber-400/[0.06]"
              : "text-zinc-600 hover:text-zinc-400"
          } ${i === 0 ? "border-r border-white/[0.06]" : ""}`}
        >
          {mode === m && (
            <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-amber-400 rounded-t-full" />
          )}
          {m === "text" ? (
            <span className="flex items-center justify-center gap-2">
              <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
                <path
                  d="M2 4h12M2 8h8M2 12h5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
              Text Prompt
            </span>
          ) : (
            <span className="flex items-center justify-center gap-2">
              <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
                <rect
                  x="1"
                  y="3"
                  width="14"
                  height="10"
                  rx="2"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <circle cx="5.5" cy="7" r="1.5" fill="currentColor" />
                <path
                  d="M1 12l4-3.5 3 2.5 3-4 4 5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              From Image
            </span>
          )}
        </button>
      ))}
    </div>
  );
}
