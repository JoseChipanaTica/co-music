"use client";

import { useRef, useState } from "react";

interface ImageUploadProps {
  imageFile: File | null;
  imagePreview: string | null;
  onFileChange: (file: File, preview: string) => void;
  onClear: () => void;
}

export function ImageUpload({
  imageFile,
  imagePreview,
  onFileChange,
  onClear,
}: ImageUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processFile = (file: File) => {
    if (file.type.startsWith("image/")) {
      onFileChange(file, URL.createObjectURL(file));
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) processFile(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      onClick={() => !imagePreview && fileInputRef.current?.click()}
      className={`relative rounded-xl border-2 border-dashed transition-all duration-200 overflow-hidden ${
        isDragging
          ? "border-amber-400/50 bg-amber-400/[0.04]"
          : imagePreview
            ? "border-white/10 cursor-default"
            : "border-white/[0.08] hover:border-white/20 bg-white/[0.01] hover:bg-white/[0.025] cursor-pointer"
      }`}
      style={{ minHeight: "180px" }}
    >
      {imagePreview ? (
        <div className="relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imagePreview}
            alt="Upload preview"
            className="w-full h-52 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-4">
            <div className="flex-1 min-w-0">
              <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-0.5">
                Uploaded
              </p>
              <p className="text-xs text-zinc-300 font-mono truncate">
                {imageFile?.name}
              </p>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onClear();
              }}
              className="ml-3 px-3 py-1.5 rounded-lg bg-black/50 hover:bg-black/70 border border-white/10 text-zinc-300 hover:text-white text-[11px] font-mono transition-all"
            >
              Replace
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-44 gap-3">
          <div
            className={`w-12 h-12 rounded-2xl border flex items-center justify-center transition-all duration-200 ${
              isDragging
                ? "bg-amber-400/10 border-amber-400/30"
                : "bg-white/[0.04] border-white/[0.07]"
            }`}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              className={isDragging ? "text-amber-400" : "text-zinc-500"}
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
          <div className="text-center">
            <p className="text-zinc-400 text-sm">
              Drop an image, or{" "}
              <span className="text-amber-400 underline underline-offset-2">
                browse
              </span>
            </p>
            <p className="text-zinc-700 text-[11px] font-mono mt-1">
              PNG · JPG · WEBP
            </p>
          </div>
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
  );
}
