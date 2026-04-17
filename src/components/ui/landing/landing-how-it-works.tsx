const STEPS = [
  {
    number: "01",
    title: "Write a prompt or upload an image",
    description:
      "Describe the sound you're imagining — a genre, a mood, a scene. Or drop any image and let it speak for itself.",
    detail: 'e.g. "Melancholic lo-fi piano, rainy night, slow 70 BPM"',
  },
  {
    number: "02",
    title: "Set your vibe",
    description:
      "Choose a genre, pick a mood, and dial in the energy level. Every slider shapes the final composition.",
    detail: "Genre · Mood · Energy 0–100%",
  },
  {
    number: "03",
    title: "Generate, listen, and download",
    description:
      "Hit generate. Google Lyria composes your track in seconds. Preview it in the browser, then download as MP3 or WAV.",
    detail: "MP3 · WAV · Shareable link",
  },
];

export function LandingHowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative bg-[#080808] px-6 py-28 border-t border-white/5"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <div className="mb-16">
          <p className="text-xs text-amber-400/70 uppercase tracking-[0.2em] font-mono font-medium mb-3">
            How it works
          </p>
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-tighter text-white leading-tight max-w-md">
            Three steps to your track.
          </h2>
        </div>

        {/* Steps */}
        <div className="flex flex-col lg:flex-row gap-0 lg:gap-0 relative">
          {/* Connector line (desktop) */}
          <div className="hidden lg:block absolute top-8 left-[calc(16.666%-1px)] right-[calc(16.666%-1px)] h-px bg-white/8 z-0" />

          {STEPS.map((step, i) => (
            <div key={step.number} className="flex-1 relative">
              {/* Connector line (mobile) */}
              {i < STEPS.length - 1 && (
                <div className="lg:hidden absolute left-8 top-16 bottom-0 w-px bg-white/8" />
              )}

              <div className="relative z-10 flex lg:flex-col gap-6 lg:gap-5 p-6 lg:p-8 lg:pr-12">
                {/* Number badge */}
                <div className="shrink-0 w-16 h-16 rounded-2xl bg-[#0f0f0f] border border-white/8 flex items-center justify-center relative">
                  <span className="text-2xl font-semibold font-mono text-white/20 leading-none">
                    {step.number}
                  </span>
                  {/* Amber dot indicator */}
                  <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-amber-400 border-2 border-[#080808]" />
                </div>

                <div className="flex-1">
                  <h3 className="text-white font-semibold text-base tracking-tight mb-2 leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-zinc-500 text-sm leading-relaxed mb-3">
                    {step.description}
                  </p>
                  <p className="text-xs font-mono text-zinc-700 bg-white/[0.03] border border-white/5 rounded-lg px-3 py-2 inline-block">
                    {step.detail}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
