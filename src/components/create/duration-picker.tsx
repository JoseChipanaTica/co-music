"use client";

import type { Duration } from "@/types/music";

interface DurationPickerProps {
  value: Duration;
  onChange: (duration: Duration) => void;
}

const OPTIONS: { value: Duration; label: string; sub: string }[] = [
  { value: "30s", label: "30 sec", sub: "Quick clip" },
  { value: "full", label: "~3 min", sub: "Complete song" },
];

export function DurationPicker({ value, onChange }: DurationPickerProps) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {OPTIONS.map((opt) => {
        const active = value === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className={[
              "flex flex-col items-start px-4 py-3 rounded-xl border text-left transition-all duration-150",
              active
                ? "bg-blue-400/10 border-blue-400/40 text-white"
                : "bg-white/[0.02] border-white/[0.07] text-zinc-400 hover:border-white/20 hover:bg-white/[0.04]",
            ].join(" ")}
          >
            <span
              className={[
                "text-sm font-semibold leading-none mb-1",
                active ? "text-blue-400" : "text-zinc-300",
              ].join(" ")}
            >
              {opt.label}
            </span>
            <span className="text-[11px] text-zinc-600">{opt.sub}</span>
          </button>
        );
      })}
    </div>
  );
}
