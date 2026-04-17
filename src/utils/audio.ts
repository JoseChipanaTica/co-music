/** Format seconds as mm:ss */
export function formatTime(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

/** Format an ISO date string as a short human-readable label */
export function formatDate(iso: string): string {
  return new Date(iso).toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

/** Map a 0-100 energy value to a text label */
export function getEnergyLabel(
  energy: number,
): "calm" | "moderate" | "intense" {
  if (energy < 33) return "calm";
  if (energy < 66) return "moderate";
  return "intense";
}
