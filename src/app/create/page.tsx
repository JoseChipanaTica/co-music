"use client";

import { CreateNav } from "@/components/create/create-nav";
import { EnergySlider } from "@/components/create/energy-slider";
import { GenerateButton } from "@/components/create/generate-button";
import { ImageUpload } from "@/components/create/image-upload";
import { OutputPanel } from "@/components/create/output-panel";
import { SongsList } from "@/components/create/songs-list";
import { SourceTabs, type Mode } from "@/components/create/source-tabs";
import { StylePanel } from "@/components/create/style-panel";
import { TextInput } from "@/components/create/text-input";
import { useState } from "react";

export default function CreatePage() {
  const [mode, setMode] = useState<Mode>("text");
  const [prompt, setPrompt] = useState("");
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [energy, setEnergy] = useState(60);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [songsRefreshKey, setSongsRefreshKey] = useState(0);

  const toggleGenre = (genre: string) => {
    setSelectedGenres((prev) =>
      prev.includes(genre) ? prev.filter((g) => g !== genre) : [...prev, genre],
    );
  };

  const toggleMood = (mood: string) => {
    setSelectedMood((prev) => (prev === mood ? null : mood));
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
      const { url } = await res.json();
      setAudioUrl(url);
      setGenerated(true);
      setSongsRefreshKey((k) => k + 1);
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
        className="pointer-events-none fixed top-0 left-1/2 -translate-x-1/2 w-[900px] h-[320px] rounded-full"
        style={{
          background:
            "radial-gradient(ellipse, rgba(245,158,11,0.05) 0%, transparent 70%)",
        }}
      />

      <CreateNav />

      <main className="relative z-10 pt-14">
        <div className="max-w-6xl mx-auto px-5 py-10">
          {/* Page heading */}
          <div className="mb-10">
            <h1
              className="text-[2.8rem] leading-none font-normal mb-3"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Create your <em className="text-amber-400 italic">track</em>
            </h1>
            <p className="text-zinc-500 text-sm leading-relaxed">
              Describe your sound or let an image compose for you.
            </p>
          </div>

          {/* Two-column layout */}
          <div className="grid grid-cols-1 lg:grid-cols-[460px_1fr] gap-5 items-start">
            {/* Left: Stepped form */}
            <div className="space-y-2">
              {/* Step 01 — Source */}
              <section className="rounded-2xl border border-white/[0.07] bg-white/[0.015] overflow-hidden">
                <div className="flex items-center gap-3 px-5 py-3 border-b border-white/[0.05]">
                  <span className="text-[10px] font-mono text-amber-400/50 tracking-[0.2em]">
                    01
                  </span>
                  <span className="text-[11px] font-mono text-zinc-500 tracking-[0.15em] uppercase">
                    Source
                  </span>
                </div>
                <div className="p-4">
                  <SourceTabs mode={mode} onModeChange={setMode} />
                </div>
              </section>

              {/* Step 02 — Input */}
              <section className="rounded-2xl border border-white/[0.07] bg-white/[0.015] overflow-hidden">
                <div className="flex items-center gap-3 px-5 py-3 border-b border-white/[0.05]">
                  <span className="text-[10px] font-mono text-amber-400/50 tracking-[0.2em]">
                    02
                  </span>
                  <span className="text-[11px] font-mono text-zinc-500 tracking-[0.15em] uppercase">
                    {mode === "text" ? "Describe your sound" : "Upload image"}
                  </span>
                </div>
                <div className="p-4">
                  {mode === "text" ? (
                    <TextInput value={prompt} onChange={setPrompt} />
                  ) : (
                    <ImageUpload
                      imageFile={imageFile}
                      imagePreview={imagePreview}
                      onFileChange={(file, preview) => {
                        setImageFile(file);
                        setImagePreview(preview);
                      }}
                      onClear={() => {
                        setImageFile(null);
                        setImagePreview(null);
                      }}
                    />
                  )}
                </div>
              </section>

              {/* Step 03 — Style & Mood */}
              <section className="rounded-2xl border border-white/[0.07] bg-white/[0.015] overflow-hidden">
                <div className="flex items-center gap-3 px-5 py-3 border-b border-white/[0.05]">
                  <span className="text-[10px] font-mono text-amber-400/50 tracking-[0.2em]">
                    03
                  </span>
                  <span className="text-[11px] font-mono text-zinc-500 tracking-[0.15em] uppercase">
                    Style & Mood
                  </span>
                  {(selectedGenres.length > 0 || selectedMood) && (
                    <span className="ml-auto text-[10px] font-mono text-amber-400/50">
                      {selectedGenres.length + (selectedMood ? 1 : 0)} selected
                    </span>
                  )}
                </div>
                <div className="p-4">
                  <StylePanel
                    selectedGenres={selectedGenres}
                    selectedMood={selectedMood}
                    onToggleGenre={toggleGenre}
                    onToggleMood={toggleMood}
                  />
                </div>
              </section>

              {/* Step 04 — Energy */}
              <section className="rounded-2xl border border-white/[0.07] bg-white/[0.015] overflow-hidden">
                <div className="flex items-center gap-3 px-5 py-3 border-b border-white/[0.05]">
                  <span className="text-[10px] font-mono text-amber-400/50 tracking-[0.2em]">
                    04
                  </span>
                  <span className="text-[11px] font-mono text-zinc-500 tracking-[0.15em] uppercase">
                    Energy Level
                  </span>
                </div>
                <div className="p-4">
                  <EnergySlider value={energy} onChange={setEnergy} />
                </div>
              </section>

              {/* Generate */}
              <div className="pt-1">
                <GenerateButton
                  canGenerate={canGenerate}
                  isGenerating={isGenerating}
                  onClick={handleGenerate}
                />
              </div>
            </div>

            {/* Right: Output panel */}
            <div className="rounded-2xl border border-white/[0.07] bg-white/[0.015] overflow-hidden sticky top-20">
              <OutputPanel
                isGenerating={isGenerating}
                generated={generated}
                audioUrl={audioUrl}
                prompt={prompt}
                imageFileName={imageFile?.name}
                selectedGenres={selectedGenres}
                selectedMood={selectedMood}
              />
            </div>
          </div>
        </div>

        {/* Songs library */}
        <div className="max-w-6xl mx-auto px-5 pb-16">
          <div className="mb-5 flex items-center justify-between">
            <h2
              className="text-xl font-normal"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Your <em className="text-amber-400 italic">library</em>
            </h2>
            <span className="text-[10px] font-mono text-zinc-700 tracking-[0.15em] uppercase">
              Recent tracks
            </span>
          </div>
          <SongsList refreshKey={songsRefreshKey} />
        </div>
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
        @keyframes bar-dance {
          0%, 100% { transform: scaleY(1); }
          50% { transform: scaleY(0.35); }
        }
      `}</style>
    </div>
  );
}
