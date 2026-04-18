"use client";

import type {
  Duration,
  GenerateRequest,
  GenerateResult,
  Mode,
} from "@/types/music";
import { toBase64 } from "@/utils/file";
import { useState } from "react";

export interface MusicGeneratorState {
  mode: Mode;
  prompt: string;
  selectedGenres: string[];
  selectedMood: string | null;
  energy: number;
  duration: Duration;
  imageFile: File | null;
  imagePreview: string | null;
  apiKey: string;
  isGenerating: boolean;
  generated: boolean;
  audioUrl: string | null;
  songsRefreshKey: number;
  canGenerate: boolean;
}

export interface MusicGeneratorActions {
  setMode: (mode: Mode) => void;
  setPrompt: (prompt: string) => void;
  toggleGenre: (genre: string) => void;
  toggleMood: (mood: string) => void;
  setEnergy: (energy: number) => void;
  setDuration: (duration: Duration) => void;
  setImage: (file: File, preview: string) => void;
  clearImage: () => void;
  setApiKey: (key: string) => void;
  generate: () => Promise<void>;
}

export type UseMusicGeneratorResult = MusicGeneratorState &
  MusicGeneratorActions;

/**
 * Owns all state and async logic for the music-creation workflow.
 * Extracts these concerns out of the page component so the UI layer stays
 * declarative and easy to read (SRP + separation of concerns).
 */
export function useMusicGenerator(): UseMusicGeneratorResult {
  const [mode, setMode] = useState<Mode>("text");
  const [prompt, setPrompt] = useState("");
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [energy, setEnergy] = useState(60);
  const [duration, setDuration] = useState<Duration>("30s");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [apiKey, setApiKey] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [songsRefreshKey, setSongsRefreshKey] = useState(0);

  const canGenerate =
    (mode === "text" && prompt.trim().length > 0) ||
    (mode === "image" && imageFile !== null);

  const toggleGenre = (genre: string) => {
    setSelectedGenres((prev) =>
      prev.includes(genre) ? prev.filter((g) => g !== genre) : [...prev, genre],
    );
  };

  const toggleMood = (mood: string) => {
    setSelectedMood((prev) => (prev === mood ? null : mood));
  };

  const setImage = (file: File, preview: string) => {
    setImageFile(file);
    setImagePreview(preview);
  };

  const clearImage = () => {
    setImageFile(null);
    setImagePreview(null);
  };

  const generate = async () => {
    if (!canGenerate) return;

    setIsGenerating(true);
    setGenerated(false);

    try {
      let imagePayload: GenerateRequest["image"];
      if (mode === "image" && imageFile) {
        const data = await toBase64(imageFile);
        imagePayload = { data, mimeType: imageFile.type };
      }

      const body: GenerateRequest = {
        prompt,
        genres: selectedGenres,
        mood: selectedMood,
        energy,
        duration,
        image: imagePayload,
        ...(apiKey.trim() && { apiKey: apiKey.trim() }),
      };

      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!res.ok) throw new Error(await res.text());

      const { url } = (await res.json()) as GenerateResult;
      setAudioUrl(url);
      setGenerated(true);
      setSongsRefreshKey((k) => k + 1);
    } catch (err) {
      console.error("Generation failed:", err);
    } finally {
      setIsGenerating(false);
    }
  };

  return {
    mode,
    setMode,
    prompt,
    setPrompt,
    selectedGenres,
    toggleGenre,
    selectedMood,
    toggleMood,
    energy,
    setEnergy,
    duration,
    setDuration,
    imageFile,
    imagePreview,
    setImage,
    clearImage,
    apiKey,
    setApiKey,
    isGenerating,
    generated,
    audioUrl,
    songsRefreshKey,
    canGenerate,
    generate,
  };
}
