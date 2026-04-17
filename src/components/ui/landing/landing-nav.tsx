import Link from "next/link";

const LOGO_BARS = [3, 6, 4, 8, 5, 7, 3, 5];

export function LandingNav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 border-b border-white/5 bg-[#080808]/80 backdrop-blur-md">
      <Link href="/" className="flex items-center gap-2.5 group">
        <div className="flex items-end gap-[2px] h-5">
          {LOGO_BARS.map((h, i) => (
            <div
              key={i}
              className="w-[3px] bg-amber-400 rounded-full group-hover:opacity-70 transition-opacity duration-200"
              style={{ height: `${h * 2.5}px` }}
            />
          ))}
        </div>
        <span className="text-white font-semibold text-base tracking-tight">
          CoMusic
        </span>
      </Link>

      <div className="flex items-center gap-6">
        <a
          href="#features"
          className="text-zinc-500 hover:text-zinc-200 transition-colors text-sm hidden sm:block"
        >
          Features
        </a>
        <a
          href="#how-it-works"
          className="text-zinc-500 hover:text-zinc-200 transition-colors text-sm hidden sm:block"
        >
          How it works
        </a>
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-zinc-500 hover:text-zinc-200 transition-colors text-sm"
        >
          GitHub
        </a>
        <Link
          href="/create"
          className="px-4 py-2 rounded-full bg-amber-400 text-black text-sm font-semibold hover:bg-amber-300 transition-all hover:scale-105 active:scale-95 shadow-md shadow-amber-400/20"
        >
          Start creating
        </Link>
      </div>
    </nav>
  );
}
