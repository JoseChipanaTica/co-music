"use client";

import { ApiKeyInput } from "@/components/create/api-key-input";
import { DurationPicker } from "@/components/create/duration-picker";
import { EnergySlider } from "@/components/create/energy-slider";
import { GenerateButton } from "@/components/create/generate-button";
import { ImageUpload } from "@/components/create/image-upload";
import { OutputPanel } from "@/components/create/output-panel";
import { SourceTabs } from "@/components/create/source-tabs";
import { StylePanel } from "@/components/create/style-panel";
import { TextInput } from "@/components/create/text-input";
import { useMusicGenerator } from "@/hooks/use-music-generator";

export function LandingApp() {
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
    apiKey,
    setApiKey,
    isGenerating,
    generated,
    audioUrl,
    canGenerate,
    generate,
  } = useMusicGenerator();

  return (
    <section
      id="create"
      className="relative bg-[#080808] px-6 py-28 border-y border-white/5 "
    >
      {/* Ambient glow */}

      <div className="relative max-w-6xl mx-auto">
        {/* Heading */}
        <div className="mb-10">
          <p className="text-[10px] font-mono text-blue-400/50 tracking-[0.2em] uppercase mb-3">
            Studio
          </p>
          <h2 className="text-[2.6rem] leading-none font-mono mb-3">
            Create your <span className="text-blue-400">track</span>
          </h2>
          <p className="text-white text-sm leading-relaxed max-w-sm">
            Describe your sound or let an image compose for you.
          </p>
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[460px_1fr] gap-5 items-start">
          {/* Left: stepped form */}
          <div className="space-y-2">
            {/* API Key */}
            <section className="rounded-2xl border border-white/[0.07] bg-white/[0.015] overflow-hidden">
              <div className="flex items-center gap-3 px-5 py-3 border-b border-white/[0.05]">
                <span className="text-[10px] font-mono text-blue-400/50 tracking-[0.2em]">
                  00
                </span>
                <span className="text-[11px] font-mono text-white tracking-[0.15em] uppercase">
                  API Key
                </span>
              </div>
              <div className="p-4">
                <ApiKeyInput value={apiKey} onChange={setApiKey} />
              </div>
            </section>

            {/* Step 01 — Source */}
            <section className="rounded-2xl border border-white/[0.07] bg-white/[0.015] overflow-hidden">
              <div className="flex items-center gap-3 px-5 py-3 border-b border-white/[0.05]">
                <span className="text-[10px] font-mono text-blue-400/50 tracking-[0.2em]">
                  01
                </span>
                <span className="text-[11px] font-mono text-white tracking-[0.15em] uppercase">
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
                <span className="text-[11px] font-mono text-white tracking-[0.15em] uppercase">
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
                <span className="text-[11px] font-mono text-white tracking-[0.15em] uppercase">
                  Style &amp; Mood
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
                <span className="text-[11px] font-mono text-white tracking-[0.15em] uppercase">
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
                <span className="text-[11px] font-mono text-white tracking-[0.15em] uppercase">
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

          {/* Right: output panel */}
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
    </section>
  );
}
