import Link from "next/link";

function VUMeter() {
  const bars = [0.35, 0.65, 1, 0.8, 0.55, 0.9, 0.45, 0.7];
  return (
    <div className="flex items-end gap-px h-4">
      {bars.map((h, i) => (
        <div
          key={i}
          className="w-[3px] rounded-full"
          style={{
            height: `${h * 16}px`,
            background: h > 0.75 ? "#fbbf24" : h > 0.5 ? "#86efac" : "#4ade80",
            opacity: 0.5 + h * 0.5,
          }}
        />
      ))}
    </div>
  );
}

export function CreateNav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-20 flex items-center justify-between px-6 h-14 border-b border-white/[0.06] bg-[#080808]/95 backdrop-blur-md">
      <Link
        href="/"
        className="flex items-center gap-1.5 text-zinc-600 hover:text-zinc-300 transition-colors"
      >
        <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
          <path
            d="M10 12L6 8l4-4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="font-mono text-[11px] tracking-[0.2em] uppercase">
          Home
        </span>
      </Link>

      <div className="flex items-center gap-3">
        <VUMeter />
        <span className="text-[11px] tracking-[0.25em] uppercase font-mono text-zinc-500">
          CoMusic Studio
        </span>
        <div className="flex items-center gap-1.5 bg-red-500/10 border border-red-500/20 rounded px-2 py-0.5">
          <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
          <span className="text-[10px] font-mono text-red-400 tracking-widest">
            REC
          </span>
        </div>
      </div>

      <div className="w-24" />
    </nav>
  );
}
