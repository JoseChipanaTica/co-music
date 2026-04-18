"use client";

import { useAudioPlayer } from "@/hooks/use-audio-player";
import { useSongs } from "@/hooks/use-songs";
import type { Song } from "@/types/music";
import { formatDate, formatTime } from "@/utils/audio";
import { downloadFromUrl } from "@/utils/file";
import { useEffect, useState } from "react";

// ─── SongRow ──────────────────────────────────────────────────────────────────

interface SongRowProps {
  song: Song;
  isActive: boolean;
  onActivate: (id: string | null) => void;
}

function SongRow({ song, isActive, onActivate }: SongRowProps) {
  const {
    audioRef,
    isPlaying,
    currentTime,
    duration,
    bars,
    play,
    pause,
    onLoadedMetadata,
    onTimeUpdate,
    onEnded: baseOnEnded,
  } = useAudioPlayer(40, 28);

  // Pause when another track becomes active
  useEffect(() => {
    if (!isActive && isPlaying) {
      pause();
    }
  }, [isActive, isPlaying, pause]);

  const handleToggle = () => {
    if (isPlaying) {
      pause();
      onActivate(null);
    } else {
      onActivate(song.id);
      play();
    }
  };

  const handleEnded = () => {
    baseOnEnded();
    onActivate(null);
  };

  const tags = [song.genre, song.mood].filter(Boolean) as string[];

  return (
    <div
      className={`group rounded-xl border transition-colors ${
        isActive
          ? "border-blue-400/25 bg-blue-400/[0.04]"
          : "border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.035]"
      }`}
    >
      <audio
        ref={audioRef}
        src={song.audioUrl}
        crossOrigin="anonymous"
        onLoadedMetadata={onLoadedMetadata}
        onTimeUpdate={onTimeUpdate}
        onEnded={handleEnded}
        className="hidden"
      />
      <div className="flex items-center gap-3 px-4 py-3">
        {/* Play button */}
        <button
          onClick={handleToggle}
          className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
            isPlaying
              ? "bg-blue-400 text-black"
              : "bg-white/[0.07] text-zinc-400 hover:bg-blue-400/20 hover:text-blue-400"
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
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            downloadFromUrl(song.audioUrl, `track-${song.id}.mp3`);
          }}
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
        </button>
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
            className="h-full bg-blue-400 rounded-full"
            style={{
              width: duration > 0 ? `${(currentTime / duration) * 100}%` : "0%",
            }}
          />
        </div>
      )}
    </div>
  );
}

// ─── SongsList ────────────────────────────────────────────────────────────────

interface SongsListProps {
  refreshKey: number;
}

export function SongsList({ refreshKey }: SongsListProps) {
  const { songs, loading } = useSongs(refreshKey);
  const [activeSongId, setActiveSongId] = useState<string | null>(null);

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
          onActivate={setActiveSongId}
        />
      ))}
    </div>
  );
}
