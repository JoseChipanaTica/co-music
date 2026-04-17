const SUGGESTIONS = [
  "Lo-fi rain sounds in a cozy Tokyo apartment",
  "Epic orchestral swell for a sci-fi climax",
  "Dark trap beat with haunting 808s",
  "Gentle folk guitar by a campfire at dusk",
];

interface TextInputProps {
  value: string;
  onChange: (value: string) => void;
}

export function TextInput({ value, onChange }: TextInputProps) {
  return (
    <div className="space-y-3">
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="A melancholic jazz piano in a rainy city at 3am, slow tempo, subtle bass, heavy reverb…"
        rows={5}
        maxLength={2500}
        className="w-full bg-white/[0.02] border border-white/[0.08] rounded-xl px-4 py-3.5 text-zinc-200 placeholder-zinc-700 text-[13px] leading-relaxed resize-none focus:outline-none focus:border-amber-400/30 focus:bg-amber-400/[0.015] transition-all duration-200"
      />

      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-wrap gap-1.5 min-w-0">
          <span className="text-[10px] font-mono text-zinc-700 tracking-[0.15em] uppercase self-center mr-1 shrink-0">
            Try:
          </span>
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              onClick={() => onChange(s)}
              className="text-[10px] font-mono text-zinc-600 hover:text-zinc-300 px-2 py-1 rounded-lg border border-white/[0.05] hover:border-white/[0.12] hover:bg-white/[0.04] transition-all truncate max-w-[130px]"
              title={s}
            >
              {s.length > 20 ? s.slice(0, 20) + "…" : s}
            </button>
          ))}
        </div>
        <span
          className={`text-[10px] font-mono tabular-nums shrink-0 self-end ${
            value.length > 450 ? "text-amber-400" : "text-zinc-700"
          }`}
        >
          {value.length}/2500
        </span>
      </div>
    </div>
  );
}
