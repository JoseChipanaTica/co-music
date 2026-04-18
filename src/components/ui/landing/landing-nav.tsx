import { Logo } from "@/components/logo";
import Link from "next/link";

export function LandingNav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 border-b border-violet-400/[0.07] bg-[#080808]/80 backdrop-blur-md">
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
          href="/studio"
          className="px-4 py-2 rounded-full text-xs font-semibold bg-gradient-to-r from-blue-500 to-blue-500 text-white transition-all hover:scale-[1.03] active:scale-[0.98] shadow-md shadow-violet-500/20"
        >
          Studio
        </Link>
      </div>
    </nav>
  );
}
