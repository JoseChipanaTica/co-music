"use client";

export function LandingHero() {
  return (
    <section className="relative flex flex-col items-center justify-center text-center px-6 pt-20 overflow-hidden bg-[#080808]">
      {/* Subtle ambient glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-60 left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full bg-blue-500/[0.05] blur-[160px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center py-8">
        {/* Badge */}
        <div className="flex items-center gap-2 mb-8 px-4 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.08]">
          <div className="w-1.5 h-1.5 rounded-full bg-blue-400/70 animate-pulse" />
          <span className="text-xs uppercase tracking-[0.2em] font-mono font-medium text-zinc-500">
            Powered by Google Lyria
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-[clamp(3rem,9vw,88px)] font-semibold tracking-tighter text-white leading-[0.92] mb-7 max-w-3xl">
          Turn <em className="not-italic text-blue-400">any idea</em>
          <br />
          into a track.
        </h1>

        {/* Sub */}
        <p className="max-w-sm text-zinc-400 text-lg leading-relaxed mb-10">
          Describe a mood, genre, or scene. CoMusic composes original music in
          seconds.
        </p>

        {/* Waveform decoration */}
        <div className="flex items-end gap-[5px] h-40 opacity-80 mb-2">
          {Array.from({ length: 52 }, (_, i) => {
            const h =
              16 +
              Math.abs(Math.sin(i * 0.72) * 110) +
              Math.abs(Math.cos(i * 0.41) * 48);
            // cycle through logo colors: green → light-green → amber → light-green
            const colors = [
              "#4ade80", // green
              "#86efac", // light green
              "#fbbf24", // amber
              "#86efac", // light green
            ];
            const color = colors[i % colors.length];
            return (
              <div
                key={i}
                className="w-[6px] rounded-full"
                style={{
                  height: `${h.toFixed(1)}px`,
                  background: color,
                }}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
