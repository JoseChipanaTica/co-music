export const GENRES = [
  "Lo-fi",
  "Classical",
  "Jazz",
  "Pop",
  "Ambient",
  "Electronic",
  "Hip-hop",
  "Rock",
  "R&B",
  "Cinematic",
];

export const MOODS = [
  { label: "Chill", icon: "🌊" },
  { label: "Energetic", icon: "⚡" },
  { label: "Dark", icon: "🌑" },
  { label: "Uplifting", icon: "☀️" },
  { label: "Melancholic", icon: "🌧️" },
  { label: "Tense", icon: "🔥" },
];

interface StylePanelProps {
  selectedGenres: string[];
  selectedMood: string | null;
  onToggleGenre: (genre: string) => void;
  onToggleMood: (mood: string) => void;
}

export function StylePanel({
  selectedGenres,
  selectedMood,
  onToggleGenre,
  onToggleMood,
}: StylePanelProps) {
  return (
    <div className="space-y-5">
      {/* Genre */}
      <div>
        <p className="text-[10px] font-mono text-zinc-600 tracking-[0.2em] uppercase mb-3 flex items-center gap-2">
          Genre
          {selectedGenres.length > 0 && (
            <span className="text-amber-400/60">
              {selectedGenres.length} selected
            </span>
          )}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {GENRES.map((genre) => (
            <button
              key={genre}
              onClick={() => onToggleGenre(genre)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-mono transition-all duration-150 ${
                selectedGenres.includes(genre)
                  ? "bg-amber-400 text-black font-semibold shadow-sm shadow-amber-400/30"
                  : "bg-white/[0.04] text-zinc-500 hover:text-zinc-200 hover:bg-white/[0.08] border border-white/[0.05] hover:border-white/[0.1]"
              }`}
            >
              {genre}
            </button>
          ))}
        </div>
      </div>

      {/* Mood */}
      <div>
        <p className="text-[10px] font-mono text-zinc-600 tracking-[0.2em] uppercase mb-3">
          Mood
        </p>
        <div className="flex flex-wrap gap-1.5">
          {MOODS.map(({ label, icon }) => (
            <button
              key={label}
              onClick={() => onToggleMood(label)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-mono transition-all duration-150 flex items-center gap-1.5 ${
                selectedMood === label
                  ? "bg-zinc-100 text-black font-semibold"
                  : "bg-white/[0.04] text-zinc-500 hover:text-zinc-200 hover:bg-white/[0.08] border border-white/[0.05] hover:border-white/[0.1]"
              }`}
            >
              <span>{icon}</span>
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
