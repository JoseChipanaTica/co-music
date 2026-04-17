import { GoogleGenAI } from "@google/genai";

/**
 * Lazily-created singleton for the Google GenAI client.
 * Centralises API key validation and prevents multiple client instantiations.
 */
let _client: GoogleGenAI | null = null;

export function getAiClient(): GoogleGenAI {
  if (!_client) {
    const apiKey = process.env.GOOGLE_GENAI_API_KEY;
    if (!apiKey) {
      throw new Error("GOOGLE_GENAI_API_KEY environment variable is not set");
    }
    _client = new GoogleGenAI({ apiKey });
  }
  return _client;
}
