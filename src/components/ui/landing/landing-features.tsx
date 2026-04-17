const FEATURES = [
  {
    label: "01",
    title: "Text to music",
    description:
      "Write a prompt describing a mood, genre, tempo, or scene. CoMusic generates a full original track in seconds.",
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 22 22"
        fill="none"
        aria-hidden="true"
      >
        <rect x="2" y="4" width="18" height="3" rx="1.5" fill="currentColor" />
        <rect x="2" y="10" width="13" height="3" rx="1.5" fill="currentColor" />
        <rect x="2" y="16" width="9" height="3" rx="1.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: "02",
    title: "Image to music",
    description:
      "Drop any photo, artwork, or screenshot. The AI reads the visual mood and composes a track inspired by it.",
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 22 22"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="2"
          y="3"
          width="18"
          height="16"
          rx="2.5"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <circle cx="8" cy="9" r="2" fill="currentColor" />
        <path
          d="M3 17l4.5-4.5 3 3 3.5-4 4 5.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    label: "03",
    title: "Style & genre control",
    description:
      "Pick from genres like lo-fi, jazz, or cinematic. Set energy, mood, and instrumentation before generating.",
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 22 22"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="7" cy="11" r="2" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="15" cy="7" r="2" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="15" cy="15" r="2" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M2 11h3M9 11h11M10 7h3M17 7h3M10 15h3M17 15h3"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    label: "04",
    title: "Built-in audio player",
    description:
      "Listen to your generated track instantly in the browser. Visual waveform playback — no app needed.",
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 22 22"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="9" stroke="currentColor" strokeWidth="1.5" />
        <polygon points="9,7.5 16,11 9,14.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: "05",
    title: "Download",
    description:
      "Export your track as MP3 or WAV. Full quality, no watermarks. Yours to keep.",
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 22 22"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M11 3v11M7 10l4 4 4-4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M3 16v1a2 2 0 002 2h12a2 2 0 002-2v-1"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    label: "06",
    title: "Song library",
    description:
      "All your generated tracks saved in a personal dashboard. Browse, replay, and organize them at any time.",
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 22 22"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="2"
          y="3"
          width="8"
          height="8"
          rx="1.5"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <rect
          x="12"
          y="3"
          width="8"
          height="8"
          rx="1.5"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <rect
          x="2"
          y="13"
          width="8"
          height="8"
          rx="1.5"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <rect
          x="12"
          y="13"
          width="8"
          height="8"
          rx="1.5"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    ),
  },
];

export function LandingFeatures() {
  return (
    <section
      id="features"
      className="relative bg-[#080808] px-6 py-28 border-t border-white/5"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <div className="mb-16">
          <p className="text-xs text-amber-400/70 uppercase tracking-[0.2em] font-mono font-medium mb-3">
            Features
          </p>
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-tighter text-white leading-tight max-w-lg">
            Everything you need to compose.
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5 rounded-2xl overflow-hidden border border-white/5">
          {FEATURES.map((f) => (
            <div
              key={f.label}
              className="group bg-[#080808] p-8 hover:bg-white/[0.02] transition-colors duration-200"
            >
              <div className="flex items-start justify-between mb-5">
                <div className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/8 flex items-center justify-center text-zinc-400 group-hover:text-amber-400 group-hover:border-amber-400/20 group-hover:bg-amber-400/5 transition-all duration-200">
                  {f.icon}
                </div>
                <span className="text-xs font-mono text-zinc-700">
                  {f.label}
                </span>
              </div>
              <h3 className="text-white font-semibold text-base mb-2 tracking-tight">
                {f.title}
              </h3>
              <p className="text-zinc-500 text-sm leading-relaxed">
                {f.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
