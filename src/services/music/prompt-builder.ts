import { getAiClient } from "@/libs/ai/gemini-client";
import type { GenerateRequest, ImagePayload } from "@/types/music";
import { getEnergyLabel } from "@/utils/audio";

/**
 * Builds a plain-text music prompt from the user's form inputs.
 * Pure function — no side effects.
 */
export function buildTextPrompt(request: GenerateRequest): string {
  const { prompt, genres, mood, energy, duration } = request;
  const parts: string[] = [];

  if (prompt?.trim()) parts.push(prompt.trim());
  if (genres?.length) parts.push(`Style: ${genres.join(", ")}`);
  if (mood) parts.push(`Mood: ${mood}`);
  if (energy !== undefined) parts.push(`Energy: ${getEnergyLabel(energy)}`);
  if (duration === "full")
    parts.push(
      "Duration: complete song around 3 minutes with intro, verse, chorus, and outro",
    );
  else parts.push("Duration: approximately 30 seconds");

  return parts.join(". ") || "An instrumental music piece";
}

/**
 * Derives a music description from an image using Gemini Vision.
 * Fulfils the Open/Closed Principle: adding more context fields requires only
 * extending `GenerateRequest` without touching the audio-generation logic.
 */
export async function buildImagePrompt(
  image: ImagePayload,
  request: Pick<GenerateRequest, "genres" | "mood" | "duration">,
): Promise<string> {
  const ai = getAiClient();
  const { genres, mood, duration } = request;

  const genreContext = genres?.length
    ? ` Incorporate these genres: ${genres.join(", ")}.`
    : "";
  const moodContext = mood ? ` Mood: ${mood}.` : "";
  const durationContext =
    duration === "full"
      ? " Compose a complete song around 3 minutes with intro, verse, chorus, and outro."
      : " Keep it approximately 30 seconds.";

  const response = await ai.models.generateContent({
    model: "gemini-3.1-flash-lite-preview",
    contents: [
      {
        role: "user",
        parts: [
          { inlineData: { mimeType: image.mimeType, data: image.data } },
          {
            text: `Describe the mood and atmosphere of this image in 1-2 sentences as a music generation prompt. Focus on tempo, instruments, and emotional feel.${genreContext}${moodContext}${durationContext}`,
          },
        ],
      },
    ],
  });

  const description =
    response.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ?? "";

  return description || "An atmospheric instrumental piece";
}
