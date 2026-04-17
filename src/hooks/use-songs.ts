"use client";

import type { Song } from "@/types/music";
import { useEffect, useState } from "react";

export interface UseSongsResult {
  songs: Song[];
  loading: boolean;
}

/**
 * Fetches the recent songs list from the API.
 * Accepts a `refreshKey` — incrementing it triggers a re-fetch, which lets
 * parent components signal that new songs have been generated without having
 * to manage fetch state themselves.
 */
export function useSongs(refreshKey: number): UseSongsResult {
  const [songs, setSongs] = useState<Song[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch("/api/songs")
      .then((r) => r.json())
      .then((data: Song[]) => setSongs(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [refreshKey]);

  return { songs, loading };
}
