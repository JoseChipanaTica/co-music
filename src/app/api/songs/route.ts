import { db, songs } from "@/libs/database";
import { desc } from "drizzle-orm";

export async function GET() {
  const rows = await db
    .select()
    .from(songs)
    .orderBy(desc(songs.createdAt))
    .limit(50);

  return Response.json(rows);
}
