import { Logo } from "@/components/logo";
import Link from "next/link";

export function LandingNav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 border-b border-white/5 bg-[#080808]/80 backdrop-blur-md">
      <Link href="/" className="flex items-center gap-2.5 group">
        <Logo />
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
          className="px-4 py-2 rounded-full bg-blue-400 text-black text-sm font-semibold hover:bg-blue-300 transition-all hover:scale-105 active:scale-95 shadow-md shadow-blue-400/20"
        >
          Start creating
        </Link>
      </div>
    </nav>
  );
}
