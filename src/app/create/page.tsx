"use client";

import { CreateNav } from "@/components/create/create-nav";
import { DurationPicker } from "@/components/create/duration-picker";
import { EnergySlider } from "@/components/create/energy-slider";
import { GenerateButton } from "@/components/create/generate-button";
import { ImageUpload } from "@/components/create/image-upload";
import { OutputPanel } from "@/components/create/output-panel";
import { SongsList } from "@/components/create/songs-list";
import { SourceTabs } from "@/components/create/source-tabs";
import { StylePanel } from "@/components/create/style-panel";
import { TextInput } from "@/components/create/text-input";
import { useMusicGenerator } from "@/hooks/use-music-generator";

export default function CreatePage() {
  const {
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
    isGenerating,
    generated,
    audioUrl,
    songsRefreshKey,
    canGenerate,
    generate,
  } = useMusicGenerator();

  return (
    <div
      className="min-h-screen bg-[#080808] text-zinc-100"
      style={{ fontFamily: "var(--font-geist-sans)" }}
    >
      <CreateNav />

      <main className="relative z-10 pt-14">
        <div className="max-w-6xl mx-auto px-5 py-10">
          {/* Page heading */}
          <div className="mb-10">
            <h1 className="text-[2.8rem] leading-none font-mono mb-3">
              Create your <span className="text-blue-400">track</span>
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
                  <span className="text-[10px] font-mono text-blue-400/50 tracking-[0.2em]">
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
                  <span className="text-[10px] font-mono text-blue-400/50 tracking-[0.2em]">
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
                      onFileChange={setImage}
                      onClear={clearImage}
                    />
                  )}
                </div>
              </section>

              {/* Step 03 — Style & Mood */}
              <section className="rounded-2xl border border-white/[0.07] bg-white/[0.015] overflow-hidden">
                <div className="flex items-center gap-3 px-5 py-3 border-b border-white/[0.05]">
                  <span className="text-[10px] font-mono text-blue-400/50 tracking-[0.2em]">
                    03
                  </span>
                  <span className="text-[11px] font-mono text-zinc-500 tracking-[0.15em] uppercase">
                    Style & Mood
                  </span>
                  {(selectedGenres.length > 0 || selectedMood) && (
                    <span className="ml-auto text-[10px] font-mono text-blue-400/50">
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
                  <span className="text-[10px] font-mono text-blue-400/50 tracking-[0.2em]">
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

              {/* Step 05 — Duration */}
              <section className="rounded-2xl border border-white/[0.07] bg-white/[0.015] overflow-hidden">
                <div className="flex items-center gap-3 px-5 py-3 border-b border-white/[0.05]">
                  <span className="text-[10px] font-mono text-blue-400/50 tracking-[0.2em]">
                    05
                  </span>
                  <span className="text-[11px] font-mono text-zinc-500 tracking-[0.15em] uppercase">
                    Duration
                  </span>
                </div>
                <div className="p-4">
                  <DurationPicker value={duration} onChange={setDuration} />
                </div>
              </section>

              {/* Generate */}
              <div className="pt-1">
                <GenerateButton
                  canGenerate={canGenerate}
                  isGenerating={isGenerating}
                  onClick={generate}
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
            <h2 className="text-xl font-mono">
              Your <span className="text-blue-400">library</span>
            </h2>
            <span className="text-[10px] font-mono text-zinc-700 tracking-[0.15em] uppercase">
              Recent tracks
            </span>
          </div>
          <SongsList refreshKey={songsRefreshKey} />
        </div>
      </main>
    </div>
  );
}
