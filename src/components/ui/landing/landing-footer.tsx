import { Logo } from "@/components/logo";

const FOOTER_LINKS = [
  { label: "GitHub", href: "https://github.com", external: true },
  {
    label: "© 2026 CoMusic",
  },
];

export function LandingFooter() {
  return (
    <footer className="bg-[#080808] border-t border-white/5 px-8 py-10">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <Logo />
          <span className="text-zinc-500 font-semibold text-sm tracking-tight">
            CoMusic
          </span>
        </div>

        {/* Tagline */}
        <p className="text-xs text-zinc-700 font-mono text-center sm:text-left">
          Powered by{" "}
          <a
            href="https://deepmind.google/models/lyria/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-600 hover:text-zinc-400 transition-colors underline underline-offset-2"
          >
            Google Lyria
          </a>
        </p>

        {/* Links */}
        <nav className="flex items-center gap-6">
          {FOOTER_LINKS.map((link) =>
            link.external ? (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-zinc-600 hover:text-zinc-400 transition-colors"
              >
                {link.label}
              </a>
            ) : (
              <a
                key={link.label}
                href={link.href}
                className="text-xs text-zinc-600 hover:text-zinc-400 transition-colors"
              >
                {link.label}
              </a>
            ),
          )}
        </nav>
      </div>
    </footer>
  );
}
