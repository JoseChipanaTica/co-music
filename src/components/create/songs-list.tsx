"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface Song {
  id: string;
  title: string;
  sourceType: "text" | "image";
  audioUrl: string;
  genre: string | null;
  mood: string | null;
  createdAt: string;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatTime(sec: number) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

function SongRow({
  song,
  isActive,
  onActivate,
}: {
  song: Song;
  isActive: boolean;
  onActivate: (id: string | null) => void;
}) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const sourceRef = useRef<MediaElementAudioSourceNode | null>(null);
  const rafRef = useRef<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [bars, setBars] = useState<number[]>(() =>
    Array.from({ length: 40 }, (_, i) =>
      Math.max(2, Math.min(28, 8 + Math.sin(i * 0.9) * 7 + (i % 5) * 1.2)),
    ),
  );

  const stopAnimation = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const startAnimation = useCallback(() => {
    const analyser = analyserRef.current;
    if (!analyser) return;
    const data = new Uint8Array(analyser.frequencyBinCount);
    const tick = () => {
      analyser.getByteFrequencyData(data);
      const count = 40;
      const step = Math.floor(data.length / count);
      setBars(
        Array.from({ length: count }, (_, i) => {
          const val = data[i * step] ?? 0;
          return Math.max(2, Math.min(28, 2 + (val / 255) * 26));
        }),
      );
      if (audioRef.current) setCurrentTime(audioRef.current.currentTime);
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  }, []);

  const setupAudioContext = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || sourceRef.current) return;
    const ctx = new AudioContext();
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 128;
    const source = ctx.createMediaElementSource(audio);
    source.connect(analyser);
    analyser.connect(ctx.destination);
    audioCtxRef.current = ctx;
    analyserRef.current = analyser;
    sourceRef.current = source;
  }, []);

  // Pause when another track becomes active
  useEffect(() => {
    if (!isActive && isPlaying) {
      audioRef.current?.pause();
      setIsPlaying(false);
      stopAnimation();
    }
  }, [isActive, isPlaying, stopAnimation]);

  useEffect(() => {
    return () => stopAnimation();
  }, [stopAnimation]);

  const handleToggle = () => {
    if (isPlaying) {
      audioRef.current?.pause();
      setIsPlaying(false);
      stopAnimation();
      onActivate(null);
    } else {
      onActivate(song.id);
      setupAudioContext();
      if (audioCtxRef.current?.state === "suspended") {
        audioCtxRef.current.resume();
      }
      audioRef.current?.play();
      setIsPlaying(true);
      startAnimation();
    }
  };

  const tags = [song.genre, song.mood].filter(Boolean) as string[];

  return (
    <div
      className={`group rounded-xl border transition-colors ${
        isActive
          ? "border-amber-400/25 bg-amber-400/[0.04]"
          : "border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.035]"
      }`}
    >
      <audio
        ref={audioRef}
        src={song.audioUrl}
        crossOrigin="anonymous"
        onLoadedMetadata={() => setDuration(audioRef.current?.duration ?? 0)}
        onTimeUpdate={() => setCurrentTime(audioRef.current?.currentTime ?? 0)}
        onEnded={() => {
          setIsPlaying(false);
          stopAnimation();
          setCurrentTime(0);
          onActivate(null);
        }}
        className="hidden"
      />
      <div className="flex items-center gap-3 px-4 py-3">
        {/* Play button */}
        <button
          onClick={handleToggle}
          className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
            isPlaying
              ? "bg-amber-400 text-black"
              : "bg-white/[0.07] text-zinc-400 hover:bg-amber-400/20 hover:text-amber-400"
          }`}
        >
          {isPlaying ? (
            <svg width="10" height="10" viewBox="0 0 14 14" fill="currentColor">
              <rect x="2" y="1" width="4" height="12" rx="1" />
              <rect x="8" y="1" width="4" height="12" rx="1" />
            </svg>
          ) : (
            <svg width="10" height="10" viewBox="0 0 14 14" fill="currentColor">
              <polygon points="3,1 13,7 3,13" />
            </svg>
          )}
        </button>

        {/* Track info */}
        <div className="flex-1 min-w-0">
          <p className="text-sm text-zinc-200 truncate">{song.title}</p>
          <div className="flex items-center gap-2 mt-0.5">
            {tags.map((t) => (
              <span
                key={t}
                className="text-[10px] font-mono text-zinc-600 bg-white/[0.04] rounded px-1.5 py-px"
              >
                {t}
              </span>
            ))}
            <span className="text-[10px] font-mono text-zinc-700">
              {formatDate(song.createdAt)}
            </span>
          </div>
        </div>

        {/* Mini waveform */}
        <div className="flex items-center gap-px h-7 w-16 shrink-0">
          {bars.map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-full"
              style={{
                height: `${h}px`,
                background:
                  isPlaying &&
                  duration > 0 &&
                  i < Math.round((currentTime / duration) * 40)
                    ? "#fbbf24"
                    : "rgba(255,255,255,0.1)",
              }}
            />
          ))}
        </div>

        {/* Duration */}
        <span className="text-[10px] font-mono text-zinc-700 shrink-0 w-9 text-right">
          {duration > 0 ? formatTime(duration) : "--:--"}
        </span>

        {/* Download */}
        <a
          href={song.audioUrl}
          download
          onClick={(e) => e.stopPropagation()}
          className="opacity-0 group-hover:opacity-100 transition-opacity w-7 h-7 rounded-lg bg-white/[0.05] hover:bg-white/[0.12] flex items-center justify-center text-zinc-500 hover:text-zinc-300 shrink-0"
        >
          <svg width="10" height="10" viewBox="0 0 13 13" fill="none">
            <path
              d="M6.5 1v8M3 6l3.5 3.5L10 6M1 11h11"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </div>

      {/* Progress bar */}
      {isActive && (
        <div
          className="mx-4 mb-3 h-0.5 bg-white/[0.06] rounded-full cursor-pointer"
          onClick={(e) => {
            if (!audioRef.current || !duration) return;
            const rect = e.currentTarget.getBoundingClientRect();
            audioRef.current.currentTime =
              ((e.clientX - rect.left) / rect.width) * duration;
          }}
        >
          <div
            className="h-full bg-amber-400 rounded-full"
            style={{
              width: duration > 0 ? `${(currentTime / duration) * 100}%` : "0%",
            }}
          />
        </div>
      )}
    </div>
  );
}

interface SongsListProps {
  refreshKey: number;
}

export function SongsList({ refreshKey }: SongsListProps) {
  const [songs, setSongs] = useState<Song[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeSongId, setActiveSongId] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    fetch("/api/songs")
      .then((r) => r.json())
      .then((data) => setSongs(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [refreshKey]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="flex items-center gap-2 text-zinc-700 text-[11px] font-mono">
          <div className="w-1 h-1 rounded-full bg-zinc-700 animate-bounce [animation-delay:0s]" />
          <div className="w-1 h-1 rounded-full bg-zinc-700 animate-bounce [animation-delay:0.15s]" />
          <div className="w-1 h-1 rounded-full bg-zinc-700 animate-bounce [animation-delay:0.3s]" />
        </div>
      </div>
    );
  }

  if (songs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 gap-2">
        <p className="text-zinc-600 text-[11px] font-mono">No tracks yet</p>
        <p className="text-zinc-700 text-[10px] font-mono">
          Generated songs will appear here
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {songs.map((song) => (
        <SongRow
          key={song.id}
          song={song}
          isActive={activeSongId === song.id}
          onActivate={(id) => setActiveSongId(id)}
        />
      ))}
    </div>
  );
}
