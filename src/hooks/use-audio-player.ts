"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export interface AudioPlayerState {
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  bars: number[];
}

export interface AudioPlayerControls {
  audioRef: React.RefObject<HTMLAudioElement | null>;
  toggle: () => void;
  play: () => void;
  pause: () => void;
  seek: (ratio: number) => void;
  stopAnimation: () => void;
  onLoadedMetadata: () => void;
  onTimeUpdate: () => void;
  onEnded: () => void;
}

export type AudioPlayer = AudioPlayerState & AudioPlayerControls;

function buildInitialBars(count: number, maxHeight: number): number[] {
  return Array.from({ length: count }, (_, i) =>
    Math.max(
      3,
      Math.min(
        maxHeight,
        20 + Math.sin(i * 0.7) * 12 + Math.sin(i * 0.3) * 8 + (i % 7) * 1.5,
      ),
    ),
  );
}

/**
 * Reusable audio-player hook that wraps the Web Audio API.
 * Previously duplicated between OutputPanel and SongRow — now a single
 * source of truth (DRY + SRP).
 *
 * @param barCount  Number of visualiser bars to render
 * @param maxHeight Maximum bar height in pixels
 */
export function useAudioPlayer(
  barCount: number,
  maxHeight: number,
): AudioPlayer {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const sourceRef = useRef<MediaElementAudioSourceNode | null>(null);
  const rafRef = useRef<number | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [bars, setBars] = useState<number[]>(() =>
    buildInitialBars(barCount, maxHeight),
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
    const step = Math.floor(data.length / barCount);

    const tick = () => {
      analyser.getByteFrequencyData(data);
      setBars(
        Array.from({ length: barCount }, (_, i) => {
          const val = data[i * step] ?? 0;
          return Math.max(
            3,
            Math.min(maxHeight, 3 + (val / 255) * (maxHeight - 3)),
          );
        }),
      );
      if (audioRef.current) setCurrentTime(audioRef.current.currentTime);
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [barCount, maxHeight]);

  const play = useCallback(() => {
    setupAudioContext();
    if (audioCtxRef.current?.state === "suspended") {
      audioCtxRef.current.resume();
    }
    audioRef.current?.play();
    setIsPlaying(true);
    startAnimation();
  }, [setupAudioContext, startAnimation]);

  const pause = useCallback(() => {
    audioRef.current?.pause();
    setIsPlaying(false);
    stopAnimation();
  }, [stopAnimation]);

  const toggle = useCallback(() => {
    if (isPlaying) pause();
    else play();
  }, [isPlaying, play, pause]);

  const seek = useCallback(
    (ratio: number) => {
      if (!audioRef.current || !duration) return;
      audioRef.current.currentTime = ratio * duration;
      setCurrentTime(audioRef.current.currentTime);
    },
    [duration],
  );

  const onLoadedMetadata = useCallback(() => {
    setDuration(audioRef.current?.duration ?? 0);
  }, []);

  const onTimeUpdate = useCallback(() => {
    setCurrentTime(audioRef.current?.currentTime ?? 0);
  }, []);

  const onEnded = useCallback(() => {
    setIsPlaying(false);
    stopAnimation();
    setCurrentTime(0);
  }, [stopAnimation]);

  // Cleanup animation frame on unmount
  useEffect(() => {
    return () => stopAnimation();
  }, [stopAnimation]);

  return {
    audioRef,
    isPlaying,
    currentTime,
    duration,
    bars,
    toggle,
    play,
    pause,
    seek,
    stopAnimation,
    onLoadedMetadata,
    onTimeUpdate,
    onEnded,
  };
}
