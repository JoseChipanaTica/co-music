import { getRecentSongs } from "@/services/songs/songs.repository";

/**
 * GET /api/songs
 * Returns the 50 most recently generated songs.
 */
export async function GET() {
  const rows = await getRecentSongs();
  return Response.json(rows);
}
