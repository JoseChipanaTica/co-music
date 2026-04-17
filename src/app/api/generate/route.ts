import { db, prompts, songs } from "@/libs/database";
import { GoogleGenAI } from "@google/genai";
import { put } from "@vercel/blob";
import { NextRequest } from "next/server";

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_GENAI_API_KEY || "",
});

export async function POST(request: NextRequest) {
  try {
    const { prompt, genres, mood, energy, image } = await request.json();

    let musicPrompt: string;

    if (image?.data) {
      // Derive a music description from the image using Gemini Vision
      const visionResponse = await ai.models.generateContent({
        model: "gemini-3.1-flash-lite-preview",
        contents: [
          {
            role: "user",
            parts: [
              { inlineData: { mimeType: image.mimeType, data: image.data } },
              {
                text: `Describe the mood and atmosphere of this image in 1-2 sentences as a music generation prompt. Focus on tempo, instruments, and emotional feel.${genres?.length ? ` Incorporate these genres: ${genres.join(", ")}.` : ""}${mood ? ` Mood: ${mood}.` : ""}`,
              },
            ],
          },
        ],
      });
      const description =
        visionResponse.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ?? "";
      musicPrompt = description || "An atmospheric instrumental piece";
    } else {
      const parts: string[] = [];
      if (prompt?.trim()) parts.push(prompt.trim());
      if (genres?.length) parts.push(`Style: ${genres.join(", ")}`);
      if (mood) parts.push(`Mood: ${mood}`);
      if (energy !== undefined) {
        const label =
          energy < 33 ? "calm" : energy < 66 ? "moderate" : "intense";
        parts.push(`Energy: ${label}`);
      }
      musicPrompt = parts.join(". ") || "An instrumental music piece";
    }

    const response = await ai.models.generateContent({
      model: "lyria-3-pro-preview",
      contents: musicPrompt,
    });

    const audioPart = response.candidates?.[0]?.content?.parts?.find(
      (p: unknown) => (p as Record<string, unknown>).inlineData,
    ) as { inlineData: { data: string; mimeType: string } } | undefined;

    if (!audioPart?.inlineData) {
      return Response.json({ error: "No audio generated" }, { status: 500 });
    }

    const audioBuffer = Buffer.from(audioPart.inlineData.data, "base64");
    const mimeType = audioPart.inlineData.mimeType || "audio/mpeg";
    const ext = mimeType.split("/")[1] ?? "mp3";
    const filename = `songs/${crypto.randomUUID()}.${ext}`;

    const blob = await put(filename, audioBuffer, {
      access: "public",
      contentType: mimeType,
    });

    const sourceType = image?.data ? "image" : "text";
    const genreLabel = genres?.length ? genres.join(", ") : null;

    const [song] = await db
      .insert(songs)
      .values({
        title: musicPrompt.slice(0, 100),
        sourceType,
        audioUrl: blob.url,
        genre: genreLabel,
        mood: mood ?? null,
      })
      .returning();

    await db.insert(prompts).values({
      songId: song.id,
      type: sourceType,
      textInput: prompt?.trim() ?? null,
      imageUrl: null,
      lyriaParams: {
        genres: genres ?? [],
        mood: mood ?? null,
        energy: energy ?? null,
        resolvedPrompt: musicPrompt,
      },
    });

    return Response.json({ url: blob.url, songId: song.id });
  } catch (error) {
    console.error("Error generating music:", error);
    return Response.json(
      { error: "Failed to generate music" },
      { status: 500 },
    );
  }
}
