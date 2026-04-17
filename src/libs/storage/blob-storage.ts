import { put } from "@vercel/blob";

export interface StoredFile {
  url: string;
}

/**
 * Stores a raw audio buffer in Vercel Blob and returns its public URL.
 * Encapsulates all blob-storage concerns so the rest of the app is not coupled
 * to the Vercel Blob SDK.
 */
export async function storeAudioFile(
  audioBuffer: Buffer,
  mimeType: string,
): Promise<StoredFile> {
  const ext = mimeType.split("/")[1] ?? "mp3";
  const filename = `songs/${crypto.randomUUID()}.${ext}`;

  const blob = await put(filename, audioBuffer, {
    access: "public",
    contentType: mimeType,
  });

  return { url: blob.url };
}
