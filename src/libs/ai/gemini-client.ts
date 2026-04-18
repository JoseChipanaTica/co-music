import { GoogleGenAI } from "@google/genai";

/**
 * Lazily-created singleton for the Google GenAI client (server env key).
 * When an explicit apiKey is provided (user-supplied), a fresh instance is
 * returned without touching the singleton so the env-key client is unaffected.
 */
let _client: GoogleGenAI | null = null;

export function getAiClient(apiKey?: string): GoogleGenAI {
  if (apiKey) {
    return new GoogleGenAI({ apiKey });
  }
  if (!_client) {
    const key = process.env.GOOGLE_GENAI_API_KEY;
    if (!key) {
      throw new Error("GOOGLE_GENAI_API_KEY environment variable is not set");
    }
    _client = new GoogleGenAI({ apiKey: key });
  }
  return _client;
}
