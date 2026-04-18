"use client";

export function LandingHero() {
  return (
    <section className=" flex flex-col items-center justify-center text-center px-6 pt-20 overflow-hidden bg-[#080808]">
      {/* Content */}
      <div className="relative z-10 flex flex-col items-center py-8">
        {/* Badge */}
        <div className="flex items-center gap-2 mb-8 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/8">
          <div className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
          <span className="text-xs uppercase tracking-[0.2em] font-mono font-medium">
            Powered by Google Lyria
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-[clamp(3rem,9vw,88px)] font-semibold tracking-tighter text-white leading-[0.92] mb-7 max-w-3xl">
          Turn{" "}
          <em
            className="text-blue-400 not-italic"
            style={{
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
      </div>
    </section>
  );
}
