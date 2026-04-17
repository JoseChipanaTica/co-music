"use client";

import Link from "next/link";

const WAVEFORM_BARS = Array.from({ length: 80 }, (_, i) => ({
  height: Math.max(
    6,
    Math.abs(Math.sin(i * 0.57) * 44) + Math.abs(Math.cos(i * 0.29) * 18) + 6,
  ),
  delay: (i * 0.042) % 1.4,
}));

const NOISE_BG = `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`;

export function LandingHero() {
  return (
    <section className="relative flex flex-col items-center justify-center min-h-screen text-center px-6 pt-20 overflow-hidden bg-[#080808]">
      {/* Noise texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: NOISE_BG, backgroundSize: "128px 128px" }}
      />

      {/* Amber glow */}
      <div className="pointer-events-none absolute top-[38%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[550px] rounded-full bg-amber-400/5 blur-[160px]" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Badge */}
        <div className="flex items-center gap-2 mb-8 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/8">
          <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
          <span className="text-xs text-amber-400/80 uppercase tracking-[0.2em] font-mono font-medium">
            Powered by Google Lyria
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-[clamp(3rem,9vw,88px)] font-semibold tracking-tighter text-white leading-[0.92] mb-7 max-w-3xl">
          Turn{" "}
          <em
            className="text-amber-400 not-italic"
            style={{
              fontFamily: "var(--font-playfair)",
              fontStyle: "italic",
            }}
          >
            any idea
          </em>
          <br />
          into a track.
        </h1>

        {/* Sub */}
        <p className="max-w-sm text-zinc-400 text-lg leading-relaxed mb-10">
          Describe a mood, genre, or scene. CoMusic composes original music in
          seconds.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-16">
          <Link
            href="/create"
            className="px-7 py-3.5 rounded-full bg-amber-400 text-black font-semibold hover:bg-amber-300 transition-all hover:scale-[1.03] active:scale-[0.98] shadow-lg shadow-amber-400/25 text-base"
          >
            Start creating
          </Link>
          <a
            href="#how-it-works"
            className="px-7 py-3.5 rounded-full text-zinc-400 hover:text-zinc-200 transition-colors text-base border border-white/10 hover:border-white/20"
          >
            See how it works
          </a>
        </div>
      </div>

      {/* Waveform visualizer */}
      <div className="relative w-full max-w-5xl z-10">
        <div className="absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-[#080808] to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-[#080808] to-transparent z-10 pointer-events-none" />
        <div className="flex items-end gap-px h-28">
          {WAVEFORM_BARS.map((bar, i) => (
            <div
              key={i}
              className="flex-1 rounded-t-full origin-bottom"
              style={{
                height: `${bar.height}px`,
                background:
                  "linear-gradient(to top, rgba(251,191,36,0.15), rgba(251,191,36,0.55))",
                animation: "bar-dance 1.4s ease-in-out infinite",
                animationDelay: `${bar.delay}s`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#080808] to-transparent pointer-events-none" />
    </section>
  );
}
