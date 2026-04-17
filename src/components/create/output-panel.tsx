"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const EXAMPLE_PROMPTS = [
  "Midnight jazz cafe with rain on the windows",
  "Cinematic tension building toward an epic reveal",
  "Gentle lo-fi beats for late-night coding sessions",
];

function WaveformAnimation() {
  return (
    <div className="flex items-center gap-px h-14 w-full">
      {Array.from({ length: 48 }).map((_, i) => (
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

interface OutputPanelProps {
  isGenerating: boolean;
  generated: boolean;
  audioUrl: string | null;
  prompt: string;
  imageFileName?: string;
  selectedGenres: string[];
  selectedMood: string | null;
}

export function OutputPanel({
  isGenerating,
  generated,
  audioUrl,
  prompt,
  imageFileName,
  selectedGenres,
  selectedMood,
}: OutputPanelProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const sourceRef = useRef<MediaElementAudioSourceNode | null>(null);
  const rafRef = useRef<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [bars, setBars] = useState<number[]>(() =>
    Array.from({ length: 80 }, (_, i) =>
      Math.max(
        3,
        Math.min(
          42,
          20 + Math.sin(i * 0.7) * 12 + Math.sin(i * 0.3) * 8 + (i % 7) * 1.5,
        ),
      ),
    ),
  );

  const setupAudioContext = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || sourceRef.current) return;
    const ctx = new AudioContext();
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 256;
    const source = ctx.createMediaElementSource(audio);
    source.connect(analyser);
    analyser.connect(ctx.destination);
    audioCtxRef.current = ctx;
    analyserRef.current = analyser;
    sourceRef.current = source;
  }, []);

  const startAnimation = useCallback(() => {
    const analyser = analyserRef.current;
    if (!analyser) return;
    const data = new Uint8Array(analyser.frequencyBinCount);
    const tick = () => {
      analyser.getByteFrequencyData(data);
      const count = 80;
      const step = Math.floor(data.length / count);
      setBars(
        Array.from({ length: count }, (_, i) => {
          const val = data[i * step] ?? 0;
          return Math.max(3, Math.min(42, 3 + (val / 255) * 39));
        }),
      );
      if (audioRef.current) setCurrentTime(audioRef.current.currentTime);
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  }, []);

  const stopAnimation = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => stopAnimation();
  }, [stopAnimation]);

  const trackName = prompt.trim() || imageFileName || "Untitled track";
  const tags = [...selectedGenres, selectedMood].filter(Boolean) as string[];

  // Empty state
  if (!isGenerating && !generated) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[460px] gap-7 px-8 text-center">
        <div className="space-y-3 flex flex-col items-center">
          <div className="w-16 h-16 rounded-3xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center">
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
              <path d="M7 16 L13 9 L13 23 Z" fill="#fbbf24" fillOpacity="0.9" />
              <circle cx="20" cy="10" r="2" fill="#fbbf24" fillOpacity="0.5" />
              <circle
                cx="24.5"
                cy="16"
                r="2.5"
                fill="#fbbf24"
                fillOpacity="0.3"
              />
              <circle
                cx="20"
                cy="22"
                r="1.5"
                fill="#fbbf24"
                fillOpacity="0.5"
              />
            </svg>
          </div>
          <div>
            <p className="text-zinc-300 text-sm font-medium mb-1">
              Your composition awaits
            </p>
            <p className="text-zinc-600 text-[12px] font-mono">
              Fill in the form and hit Generate
            </p>
          </div>
        </div>

        <div className="w-full max-w-[300px] space-y-2">
          <p className="text-[10px] font-mono text-zinc-700 tracking-[0.15em] uppercase mb-3">
            Need inspiration?
          </p>
          {EXAMPLE_PROMPTS.map((p) => (
            <div
              key={p}
              className="px-3.5 py-2.5 rounded-xl bg-white/[0.025] border border-white/[0.05] text-left hover:bg-white/[0.04] hover:border-white/[0.08] transition-colors cursor-default"
            >
              <p className="text-[11px] text-zinc-500 font-mono leading-relaxed">
                &ldquo;{p}&rdquo;
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Loading state
  if (isGenerating) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[460px] gap-5 px-8">
        <WaveformAnimation />
        <div className="text-center space-y-1">
          <p className="text-zinc-400 text-[11px] font-mono tracking-[0.2em] uppercase">
            Composing with Lyria…
          </p>
          <p className="text-zinc-700 text-[10px] font-mono">
            This may take a few seconds
          </p>
        </div>
      </div>
    );
  }

  // Player state
  return (
    <div className="p-6 flex flex-col gap-5 h-full">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse shrink-0" />
            <span className="text-[10px] font-mono text-zinc-600 tracking-[0.2em] uppercase">
              Track ready
            </span>
          </div>
          <p className="text-white text-sm font-medium truncate">{trackName}</p>
          {tags.length > 0 && (
            <p className="text-zinc-600 text-[11px] font-mono mt-0.5">
              {tags.join(" · ")}
            </p>
          )}
        </div>
        <a
          href={audioUrl ?? "#"}
          download="track.mp3"
          className="h-8 px-3 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] transition-colors flex items-center gap-1.5 text-zinc-400 hover:text-white text-[11px] font-mono shrink-0 border border-white/[0.06]"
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

      {/* Waveform visualization */}
      <div className="flex items-center gap-px h-14 rounded-xl overflow-hidden bg-black/30 px-3">
        {bars.map((h, i) => {
          const played =
            duration > 0 && i < Math.round((currentTime / duration) * 80);
          return (
            <div
              key={i}
              className="flex-1 rounded-full transition-none"
              style={{
                height: `${h}px`,
                background: played ? "#fbbf24" : "rgba(255,255,255,0.08)",
              }}
            />
          );
        })}
      </div>

      {/* Player controls */}
      <audio
        ref={audioRef}
        src={audioUrl ?? undefined}
        onLoadedMetadata={() => setDuration(audioRef.current?.duration ?? 0)}
        onTimeUpdate={() => setCurrentTime(audioRef.current?.currentTime ?? 0)}
        onEnded={() => {
          setIsPlaying(false);
          stopAnimation();
          setCurrentTime(0);
        }}
        className="hidden"
        crossOrigin="anonymous"
      />
      <div className="flex items-center gap-3">
        <button
          onClick={() => {
            if (isPlaying) {
              audioRef.current?.pause();
              setIsPlaying(false);
              stopAnimation();
            } else {
              setupAudioContext();
              if (audioCtxRef.current?.state === "suspended") {
                audioCtxRef.current.resume();
              }
              audioRef.current?.play();
              setIsPlaying(true);
              startAnimation();
            }
          }}
          className="w-10 h-10 rounded-full bg-amber-400 text-black flex items-center justify-center hover:bg-amber-300 transition-colors shadow-md shadow-amber-400/25 shrink-0"
        >
          {isPlaying ? (
            <svg width="12" height="12" viewBox="0 0 14 14" fill="currentColor">
              <rect x="2" y="1" width="4" height="12" rx="1" />
              <rect x="8" y="1" width="4" height="12" rx="1" />
            </svg>
          ) : (
            <svg width="12" height="12" viewBox="0 0 14 14" fill="currentColor">
              <polygon points="3,1 13,7 3,13" />
            </svg>
          )}
        </button>
        <div
          className="flex-1 h-1 bg-white/[0.06] rounded-full relative overflow-hidden cursor-pointer"
          onClick={(e) => {
            if (!audioRef.current || !duration) return;
            const rect = e.currentTarget.getBoundingClientRect();
            const ratio = (e.clientX - rect.left) / rect.width;
            audioRef.current.currentTime = ratio * duration;
            setCurrentTime(audioRef.current.currentTime);
          }}
        >
          <div
            className="absolute left-0 top-0 h-full bg-amber-400 rounded-full"
            style={{
              width: duration > 0 ? `${(currentTime / duration) * 100}%` : "0%",
            }}
          />
        </div>
        <span className="text-[10px] font-mono text-zinc-700 shrink-0">
          {duration > 0
            ? `${Math.floor(duration / 60)}:${String(Math.floor(duration % 60)).padStart(2, "0")}`
            : "--:--"}
        </span>
      </div>

      {/* Generate again hint */}
      <div className="mt-auto pt-4 border-t border-white/[0.05]">
        <p className="text-[11px] font-mono text-zinc-700 text-center">
          Adjust your settings and generate again to refine your sound
        </p>
      </div>
    </div>
  );
}
