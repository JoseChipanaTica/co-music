import Link from "next/link";

export function LandingCta() {
  return (
    <section className="relative bg-[#080808] px-6 py-24 border-t border-white/5">
      <div className="max-w-5xl mx-auto">
        <div className="relative rounded-3xl bg-white/[0.03] border border-white/8 overflow-hidden px-10 py-16 text-center">
          {/* Glow */}
          <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] rounded-full bg-blue-400/5 blur-[100px]" />

          {/* Decorative waveform */}
          <div className="flex items-end justify-center gap-[2px] h-10 mb-10 opacity-20">
            {Array.from({ length: 40 }, (_, i) => (
              <div
                key={i}
                className="w-1.5 rounded-full bg-blue-400"
                style={{
                  height: `${parseFloat(
                    (
                      8 +
                      Math.abs(Math.sin(i * 0.6) * 22) +
                      Math.abs(Math.cos(i * 0.35) * 10)
                    ).toFixed(4),
                  )}px`,
                }}
              />
            ))}
          </div>

          <div className="relative z-10">
            <p className="text-xs text-blue-400/70 uppercase tracking-[0.2em] font-mono font-medium mb-5">
              Free & open-source
            </p>
            <h2 className="text-4xl sm:text-5xl font-semibold tracking-tighter text-white leading-tight mb-5">
              Ready to compose?
            </h2>
            <p className="text-zinc-500 text-lg max-w-sm mx-auto mb-10 leading-relaxed">
              Start generating original music from a single sentence. No sign-up
              required.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/create"
                className="px-8 py-4 rounded-full bg-blue-400 text-black font-semibold hover:bg-blue-300 transition-all hover:scale-[1.03] active:scale-[0.98] shadow-lg shadow-blue-400/25 text-base"
              >
                Start creating — it&apos;s free
              </Link>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 rounded-full text-zinc-400 hover:text-zinc-200 transition-colors text-base border border-white/10 hover:border-white/20"
              >
                View on GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
