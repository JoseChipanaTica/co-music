const BARS = 28;

interface EnergySliderProps {
  value: number;
  onChange: (value: number) => void;
}

export function EnergySlider({ value, onChange }: EnergySliderProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="text-[10px] font-mono text-zinc-700">Calm</span>
          <div className="flex gap-px">
            {Array.from({ length: BARS }).map((_, i) => {
              const threshold = Math.round((i / (BARS - 1)) * 100);
              const active = value >= threshold;
              const isHot = threshold > 75;
              const isMid = threshold > 40;
              return (
                <div
                  key={i}
                  className="w-[3px] h-3.5 rounded-sm transition-all duration-75"
                  style={{
                    background: active
                      ? isHot
                        ? "#fbbf24"
                        : isMid
                          ? "#86efac"
                          : "#4ade80"
                      : "rgba(255,255,255,0.06)",
                  }}
                />
              );
            })}
          </div>
          <span className="text-[10px] font-mono text-zinc-700">Intense</span>
        </div>
        <span className="text-[11px] font-mono text-amber-400 tabular-nums font-semibold w-9 text-right">
          {value}%
        </span>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-1 appearance-none rounded-full cursor-pointer"
        style={{
          background: `linear-gradient(to right, #fbbf24 ${value}%, rgba(255,255,255,0.06) ${value}%)`,
        }}
      />
    </div>
  );
}
