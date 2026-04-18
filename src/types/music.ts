// ─── Domain: Source ────────────────────────────────────────────────────────────

export type SourceType = "text" | "image";

/** The active creation mode in the UI */
export type Mode = SourceType;

// ─── Domain: Image ─────────────────────────────────────────────────────────────

export interface ImagePayload {
  data: string;
  mimeType: string;
}

// ─── Domain: Duration ──────────────────────────────────────────────────────────

/** "30s" = ~30-second clip · "full" = complete song (~3 min) */
export type Duration = "30s" | "full";

// ─── Domain: Generation ────────────────────────────────────────────────────────

export interface GenerateRequest {
  prompt?: string;
  genres?: string[];
  mood?: string | null;
  energy?: number;
  duration?: Duration;
  image?: ImagePayload;
  /** User-supplied Gemini API key; overrides the server env var when provided */
  apiKey?: string;
}

export interface GenerateResult {
  url: string;
  songId: string;
}

// ─── Domain: Song ──────────────────────────────────────────────────────────────

export interface Song {
  id: string;
  title: string;
  sourceType: SourceType;
  audioUrl: string;
  durationSec: number | null;
  genre: string | null;
  mood: string | null;
  createdAt: string;
}
