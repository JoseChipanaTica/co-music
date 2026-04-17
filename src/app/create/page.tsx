"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

const GENRES = [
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

const MOODS = [
  { label: "Chill", icon: "🌊" },
  { label: "Energetic", icon: "⚡" },
  { label: "Dark", icon: "🌑" },
  { label: "Uplifting", icon: "☀️" },
  { label: "Melancholic", icon: "🌧️" },
  { label: "Tense", icon: "🔥" },
];

type Mode = "text" | "image";

export default function CreatePage() {
  const [mode, setMode] = useState<Mode>("text");
  const [prompt, setPrompt] = useState("");
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [energy, setEnergy] = useState(60);
  const [isDragging, setIsDragging] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    return () => {
      if (audioUrl) URL.revokeObjectURL(audioUrl);
    };
  }, [audioUrl]);

  const toggleGenre = (genre: string) => {
    setSelectedGenres((prev) =>
      prev.includes(genre) ? prev.filter((g) => g !== genre) : [...prev, genre],
    );
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const toBase64 = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve((reader.result as string).split(",")[1]);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

  const handleGenerate = async () => {
    if (mode === "text" && !prompt.trim()) return;
    if (mode === "image" && !imageFile) return;
    setIsGenerating(true);
    setGenerated(false);
    setIsPlaying(false);
    try {
      let imagePayload: { data: string; mimeType: string } | undefined;
      if (mode === "image" && imageFile) {
        const data = await toBase64(imageFile);
        imagePayload = { data, mimeType: imageFile.type };
      }
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt,
          genres: selectedGenres,
          mood: selectedMood,
          energy,
          image: imagePayload,
        }),
      });
      if (!res.ok) throw new Error(await res.text());
      const blob = await res.blob();
      if (audioUrl) URL.revokeObjectURL(audioUrl);
      setAudioUrl(URL.createObjectURL(blob));
      setGenerated(true);
    } catch (err) {
      console.error("Generation failed:", err);
    } finally {
      setIsGenerating(false);
    }
  };

  const canGenerate =
    (mode === "text" && prompt.trim().length > 0) ||
    (mode === "image" && imageFile !== null);

  return (
    <div
      className="min-h-screen bg-[#080808] text-zinc-100"
      style={{ fontFamily: "var(--font-geist-sans)" }}
    >
      {/* Scanline texture */}
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.007) 2px, rgba(255,255,255,0.007) 4px)",
        }}
      />
      {/* Warm ambient glow */}
      <div
        className="pointer-events-none fixed top-0 left-1/2 -translate-x-1/2 w-[700px] h-[280px] rounded-full"
        style={{
          background:
            "radial-gradient(ellipse, rgba(245,158,11,0.06) 0%, transparent 70%)",
        }}
      />

      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-4 border-b border-white/[0.06]">
        <Link
          href="/"
          className="flex items-center gap-1.5 text-zinc-600 hover:text-zinc-300 transition-colors"
        >
          <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
            <path
              d="M10 12L6 8l4-4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="font-mono text-[11px] tracking-[0.2em] uppercase">
            Home
          </span>
        </Link>

        <div className="flex items-center gap-3">
          <VUMeter />
          <span className="text-[11px] tracking-[0.25em] uppercase font-mono text-zinc-500">
            CoMusic Studio
          </span>
          <div className="flex items-center gap-1.5 bg-red-500/10 border border-red-500/20 rounded px-2 py-0.5">
            <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            <span className="text-[10px] font-mono text-red-400 tracking-widest">
              REC
            </span>
          </div>
        </div>

        <div className="w-24" />
      </nav>

      <main className="relative z-10 max-w-2xl mx-auto px-5 py-10">
        {/* Heading */}
        <div className="mb-8">
          <h1
            className="text-[2.6rem] leading-none font-normal mb-2.5"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Create your <em className="text-amber-400 italic">track</em>
          </h1>
          <p className="text-zinc-500 text-sm leading-relaxed">
            Describe your sound or let an image compose for you.
          </p>
        </div>

        {/* Console panel */}
        <div className="rounded-2xl border border-white/[0.07] bg-white/[0.015] overflow-hidden">
          {/* Source selector tabs */}
          <div className="flex border-b border-white/[0.06]">
            {(["text", "image"] as const).map((m, i) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`flex-1 py-3.5 text-[11px] font-mono tracking-[0.2em] uppercase transition-all duration-200 relative ${
                  mode === m
                    ? "text-amber-400 bg-amber-400/[0.04]"
                    : "text-zinc-600 hover:text-zinc-400"
                } ${i === 0 ? "border-r border-white/[0.06]" : ""}`}
              >
                {mode === m && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-amber-400 rounded-t-full" />
                )}
                {m === "text" ? "✦ Text Prompt" : "⬡ From Image"}
              </button>
            ))}
          </div>

          {/* Input area */}
          <div className="p-5">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[10px] font-mono text-zinc-600 tracking-[0.2em] uppercase">
                Track Concept
              </span>
              {mode === "text" && (
                <span className="text-[10px] font-mono text-zinc-700 tabular-nums">
                  {prompt.length} chars
                </span>
              )}
            </div>

            {mode === "text" ? (
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="A melancholic jazz piano in a rainy city at 3am, slow tempo, subtle bass, heavy reverb..."
                rows={4}
                className="w-full bg-transparent border border-white/[0.07] rounded-xl px-4 py-3 text-zinc-200 placeholder-zinc-700 text-sm leading-relaxed resize-none focus:outline-none focus:border-amber-400/30 transition-colors duration-200"
              />
            ) : (
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`relative cursor-pointer rounded-xl border-2 border-dashed transition-all duration-200 overflow-hidden ${
                  isDragging
                    ? "border-amber-400/50 bg-amber-400/[0.03]"
                    : imagePreview
                      ? "border-white/10"
                      : "border-white/[0.08] hover:border-white/20 bg-white/[0.01] hover:bg-white/[0.03]"
                }`}
                style={{ minHeight: "180px" }}
              >
                {imagePreview ? (
                  <div className="relative">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={imagePreview}
                      alt="Upload preview"
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-3">
                      <span className="text-xs text-zinc-400 font-mono truncate">
                        {imageFile?.name}
                      </span>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setImageFile(null);
                        setImagePreview(null);
                      }}
                      className="absolute top-2 right-2 w-6 h-6 rounded-full bg-black/70 text-zinc-300 hover:text-white flex items-center justify-center text-[10px]"
                    >
                      ✕
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center h-44 gap-2 text-center">
                    <div className="w-10 h-10 rounded-xl bg-white/[0.04] flex items-center justify-center mb-1">
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 20 20"
                        fill="none"
                      >
                        <path
                          d="M10 3v10M6 7l4-4 4 4M3 14v1a2 2 0 002 2h10a2 2 0 002-2v-1"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                    <p className="text-zinc-500 text-sm">
                      Drop an image, or{" "}
                      <span className="text-amber-400 underline underline-offset-2">
                        browse
                      </span>
                    </p>
                    <p className="text-zinc-700 text-xs font-mono">
                      PNG · JPG · WEBP
                    </p>
                  </div>
                )}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleFileChange}
                />
              </div>
            )}
          </div>

          <div className="h-px bg-white/[0.05] mx-5" />

          {/* Style + Mood */}
          <div className="p-5 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {/* Genre */}
            <div>
              <span className="text-[10px] font-mono text-zinc-600 tracking-[0.2em] uppercase mb-3 block">
                Style
              </span>
              <div className="flex flex-wrap gap-1.5">
                {GENRES.map((genre) => (
                  <button
                    key={genre}
                    onClick={() => toggleGenre(genre)}
                    className={`px-2.5 py-1 rounded text-[11px] font-mono transition-all duration-150 ${
                      selectedGenres.includes(genre)
                        ? "bg-amber-400 text-black font-semibold shadow-sm shadow-amber-400/30"
                        : "bg-white/[0.04] text-zinc-500 hover:text-zinc-200 hover:bg-white/[0.08] border border-white/[0.05]"
                    }`}
                  >
                    {genre}
                  </button>
                ))}
              </div>
            </div>

            {/* Mood */}
            <div>
              <span className="text-[10px] font-mono text-zinc-600 tracking-[0.2em] uppercase mb-3 block">
                Mood
              </span>
              <div className="flex flex-wrap gap-1.5">
                {MOODS.map(({ label, icon }) => (
                  <button
                    key={label}
                    onClick={() =>
                      setSelectedMood((prev) => (prev === label ? null : label))
                    }
                    className={`px-2.5 py-1 rounded text-[11px] font-mono transition-all duration-150 flex items-center gap-1.5 ${
                      selectedMood === label
                        ? "bg-zinc-200 text-black font-semibold"
                        : "bg-white/[0.04] text-zinc-500 hover:text-zinc-200 hover:bg-white/[0.08] border border-white/[0.05]"
                    }`}
                  >
                    <span className="text-[11px]">{icon}</span>
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="h-px bg-white/[0.05] mx-5" />

          {/* Energy — LED fader */}
          <div className="p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-mono text-zinc-600 tracking-[0.2em] uppercase">
                Energy
              </span>
              <div className="flex items-center gap-2.5">
                <span className="text-[10px] font-mono text-zinc-700">
                  Calm
                </span>
                <div className="flex gap-px">
                  {Array.from({ length: 24 }).map((_, i) => {
                    const threshold = Math.round((i / 23) * 100);
                    const active = energy >= threshold;
                    const isHot = threshold > 75;
                    const isMid = threshold > 40;
                    return (
                      <div
                        key={i}
                        className="w-[3px] h-3 rounded-sm transition-all duration-100"
                        style={{
                          background: active
                            ? isHot
                              ? "#fbbf24"
                              : isMid
                                ? "#86efac"
                                : "#4ade80"
                            : "rgba(255,255,255,0.06)",
                        }}
                      />
                    );
                  })}
                </div>
                <span className="text-[10px] font-mono text-zinc-700">
                  Intense
                </span>
                <span className="text-[10px] font-mono text-amber-400 w-7 text-right tabular-nums">
                  {energy}%
                </span>
              </div>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={energy}
              onChange={(e) => setEnergy(Number(e.target.value))}
              className="w-full h-1 appearance-none rounded-full cursor-pointer"
              style={{
                background: `linear-gradient(to right, #fbbf24 ${energy}%, rgba(255,255,255,0.06) ${energy}%)`,
              }}
            />
          </div>

          <div className="h-px bg-white/[0.05]" />

          {/* Generate */}
          <div className="p-5">
            <button
              onClick={handleGenerate}
              disabled={!canGenerate || isGenerating}
              className={`w-full h-12 rounded-xl text-[11px] font-mono tracking-[0.15em] uppercase transition-all duration-300 ${
                canGenerate && !isGenerating
                  ? "bg-amber-400 text-black hover:bg-amber-300 shadow-lg shadow-amber-400/20 hover:shadow-amber-400/35 active:scale-[0.99]"
                  : "bg-white/[0.04] text-zinc-700 cursor-not-allowed border border-white/[0.05]"
              }`}
            >
              {isGenerating ? (
                <span className="flex items-center justify-center gap-3">
                  <WaveformSpinner />
                  Composing track…
                </span>
              ) : (
                "⬤  Generate Track"
              )}
            </button>
          </div>
        </div>

        {/* Output */}
        {(isGenerating || generated) && (
          <div className="mt-5 rounded-2xl bg-white/[0.015] border border-white/[0.07] overflow-hidden">
            <div className="flex items-center gap-2 px-5 py-3 border-b border-white/[0.05]">
              <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              <span className="text-[10px] font-mono text-zinc-600 tracking-[0.2em] uppercase">
                Output
              </span>
            </div>

            {isGenerating ? (
              <div className="px-5 py-10 flex flex-col items-center gap-4">
                <WaveformAnimation />
                <p className="text-zinc-600 text-[11px] font-mono tracking-[0.2em] uppercase">
                  Composing with Lyria…
                </p>
              </div>
            ) : (
              <div className="p-5">
                <div className="flex items-start justify-between mb-5">
                  <div>
                    <p className="text-white text-sm font-medium truncate max-w-[260px]">
                      {prompt.trim() || imageFile?.name || "Untitled track"}
                    </p>
                    {(selectedGenres.length > 0 || selectedMood) && (
                      <p className="text-zinc-600 text-[11px] font-mono mt-1">
                        {[...selectedGenres, selectedMood]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                    )}
                  </div>
                  <a
                    href={audioUrl ?? "#"}
                    download="track.mp3"
                    className="h-7 px-3 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] transition-colors flex items-center gap-1.5 text-zinc-400 hover:text-white text-[11px] font-mono shrink-0"
                  >
                    <svg width="11" height="11" viewBox="0 0 13 13" fill="none">
                      <path
                        d="M6.5 1v8M3 6l3.5 3.5L10 6M1 11h11"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    Export
                  </a>
                </div>

                {/* Waveform */}
                <div className="flex items-center gap-px h-10 mb-4 rounded-lg overflow-hidden bg-black/20 px-2">
                  {Array.from({ length: 80 }).map((_, i) => {
                    const height =
                      20 +
                      Math.sin(i * 0.7) * 12 +
                      Math.sin(i * 0.3) * 8 +
                      (i % 7) * 1.5;
                    const played = i < 20;
                    return (
                      <div
                        key={i}
                        className="flex-1 rounded-full"
                        style={{
                          height: `${Math.max(3, Math.min(32, height))}px`,
                          background: played
                            ? "#fbbf24"
                            : "rgba(255,255,255,0.08)",
                        }}
                      />
                    );
                  })}
                </div>

                {/* Player */}
                <audio
                  ref={audioRef}
                  src={audioUrl ?? undefined}
                  onEnded={() => setIsPlaying(false)}
                  className="hidden"
                />
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => {
                      if (isPlaying) {
                        audioRef.current?.pause();
                        setIsPlaying(false);
                      } else {
                        audioRef.current?.play();
                        setIsPlaying(true);
                      }
                    }}
                    className="w-9 h-9 rounded-full bg-amber-400 text-black flex items-center justify-center hover:bg-amber-300 transition-colors shadow-md shadow-amber-400/20 shrink-0"
                  >
                    {isPlaying ? (
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 14 14"
                        fill="currentColor"
                      >
                        <rect x="2" y="1" width="4" height="12" rx="1" />
                        <rect x="8" y="1" width="4" height="12" rx="1" />
                      </svg>
                    ) : (
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 14 14"
                        fill="currentColor"
                      >
                        <polygon points="3,1 13,7 3,13" />
                      </svg>
                    )}
                  </button>
                  <div className="flex-1 h-1 bg-white/[0.06] rounded-full relative overflow-hidden">
                    <div
                      className="absolute left-0 top-0 h-full bg-amber-400 rounded-full"
                      style={{
                        width: isPlaying ? "100%" : "0%",
                        transition: "width 0.3s linear",
                      }}
                    />
                  </div>
                  <span className="text-[10px] font-mono text-zinc-700 shrink-0">
                    30s
                  </span>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      <style>{`
        input[type='range']::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background: #fbbf24;
          cursor: pointer;
          box-shadow: 0 0 0 3px rgba(251,191,36,0.15), 0 0 10px rgba(251,191,36,0.25);
        }
        input[type='range']::-moz-range-thumb {
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background: #fbbf24;
          cursor: pointer;
          border: none;
          box-shadow: 0 0 0 3px rgba(251,191,36,0.15), 0 0 10px rgba(251,191,36,0.25);
        }
      `}</style>
    </div>
  );
}

function VUMeter() {
  const heights = [0.35, 0.65, 1, 0.8, 0.55, 0.9, 0.45, 0.7];
  return (
    <div className="flex items-end gap-px h-4">
      {heights.map((h, i) => (
        <div
          key={i}
          className="w-[3px] rounded-full"
          style={{
            height: `${h * 16}px`,
            background: h > 0.75 ? "#fbbf24" : h > 0.5 ? "#86efac" : "#4ade80",
            opacity: 0.5 + h * 0.5,
          }}
        />
      ))}
    </div>
  );
}

function WaveformSpinner() {
  return (
    <span className="flex items-end gap-0.5 h-4">
      {[0, 1, 2, 3].map((i) => (
        <span
          key={i}
          className="block w-0.5 bg-current rounded-full animate-bounce"
          style={{
            height: `${8 + i * 3}px`,
            animationDelay: `${i * 0.12}s`,
            animationDuration: "0.7s",
          }}
        />
      ))}
    </span>
  );
}

function WaveformAnimation() {
  return (
    <div className="flex items-center gap-px h-12">
      {Array.from({ length: 40 }).map((_, i) => (
        <div
          key={i}
          className="flex-1 rounded-full"
          style={{
            height: `${10 + Math.sin(i * 0.8) * 8 + (i % 5) * 2}px`,
            background: `hsl(${36 + i * 1.5}, 88%, ${48 + Math.sin(i * 0.4) * 8}%)`,
            animation: `bar-dance ${0.6 + (i % 4) * 0.15}s ease-in-out infinite`,
            animationDelay: `${(i * 0.04) % 0.8}s`,
          }}
        />
      ))}
    </div>
  );
}
