import { db, prompts, songs } from "@/libs/database";
import type { GenerateRequest } from "@/types/music";
import { desc } from "drizzle-orm";
import type { GeneratedAudio } from "../music/music-generator.service";

/**
 * Repository: encapsulates all database access for songs and their prompts.
 * Keeps Drizzle ORM details out of route handlers and services, and makes the
 * persistence layer easy to swap or test in isolation.
 */

export async function persistGeneratedSong(
  audio: GeneratedAudio,
  request: GenerateRequest,
) {
  const genreLabel = request.genres?.length ? request.genres.join(", ") : null;

  const [song] = await db
    .insert(songs)
    .values({
      title: audio.prompt.slice(0, 100),
      sourceType: audio.sourceType,
      audioUrl: audio.url,
      genre: genreLabel,
      mood: request.mood ?? null,
    })
    .returning();

  await db.insert(prompts).values({
    songId: song.id,
    type: audio.sourceType,
    textInput: request.prompt?.trim() ?? null,
    imageUrl: null,
    lyriaParams: {
      genres: request.genres ?? [],
      mood: request.mood ?? null,
      energy: request.energy ?? null,
      resolvedPrompt: audio.prompt,
    },
  });

  return song;
}

export async function getRecentSongs(limit = 50) {
  return db.select().from(songs).orderBy(desc(songs.createdAt)).limit(limit);
}
