import { generateMusic } from "@/services/music/music-generator.service";
import { persistGeneratedSong } from "@/services/songs/songs.repository";
import type { GenerateRequest } from "@/types/music";
import { NextRequest } from "next/server";

/**
 * POST /api/generate
 * Thin route handler: parses the request, delegates to services, and returns
 * the result. No business logic lives here.
 */
export async function POST(request: NextRequest) {
  try {
    const body: GenerateRequest = await request.json();
    const audio = await generateMusic(body);
    const song = await persistGeneratedSong(audio, body);
    return Response.json({ url: audio.url, songId: song.id });
  } catch (error) {
    console.error("Error generating music:", error);
    return Response.json(
      { error: "Failed to generate music" },
      { status: 500 },
    );
  }
}
