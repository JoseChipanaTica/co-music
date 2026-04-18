export function Logo() {
  const bars = [0.35, 0.65, 1, 0.8, 0.55, 0.9, 0.45, 0.7];
  return (
    <div className="flex items-end gap-px h-4">
      {bars.map((h, i) => (
        <div
          key={i}
          className="w-[3px] rounded-full"
          style={{
            height: `${h * 16}px`,
            background: h > 0.75 ? "#fbbf24" : h > 0.5 ? "#86efac" : "#4ade80",
            opacity: 0.5 + h * 0.5,
          }}
        />
      ))}
    </div>
  );
}
