"use client";

import { useState } from "react";

interface ApiKeyInputProps {
  value: string;
  onChange: (key: string) => void;
}

export function ApiKeyInput({ value, onChange }: ApiKeyInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <svg
          width="13"
          height="13"
          viewBox="0 0 16 16"
          fill="none"
          className="text-blue-400/60 shrink-0"
        >
          <path
            d="M10 1a4 4 0 0 1 1 7.87V10h1a1 1 0 0 1 0 2h-1v1a1 1 0 0 1-2 0v-1H8a1 1 0 0 1 0-2h1V8.87A4 4 0 0 1 10 1ZM10 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z"
            fill="currentColor"
          />
        </svg>
        <span className="text-[11px] font-mono text-zinc-500 tracking-[0.12em] uppercase">
          Gemini API Key
        </span>
        <a
          href="https://aistudio.google.com/app/apikey"
          target="_blank"
          rel="noopener noreferrer"
          className="ml-auto text-[10px] font-mono text-blue-400/50 hover:text-blue-400 transition-colors"
        >
          Get a key ↗
        </a>
      </div>

      <div className="relative flex items-center">
        <input
          type={visible ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="AIza…"
          autoComplete="off"
          spellCheck={false}
          className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-2.5 pr-10 text-sm font-mono text-zinc-200 placeholder:text-zinc-700 focus:outline-none focus:border-blue-400/40 focus:bg-white/[0.06] transition-all"
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          className="absolute right-3 text-zinc-600 hover:text-zinc-400 transition-colors"
          aria-label={visible ? "Hide API key" : "Show API key"}
        >
          {visible ? (
            <svg width="15" height="15" viewBox="0 0 20 20" fill="currentColor">
              <path d="M10 3C5 3 1.73 7.11 1 10c.73 2.89 4 7 9 7s8.27-4.11 9-7c-.73-2.89-4-7-9-7Zm0 12a5 5 0 1 1 0-10 5 5 0 0 1 0 10Zm0-8a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
            </svg>
          ) : (
            <svg width="15" height="15" viewBox="0 0 20 20" fill="currentColor">
              <path d="M2.22 2.22a.75.75 0 0 0 0 1.06l1.54 1.54A10.45 10.45 0 0 0 1 10c.73 2.89 4 7 9 7a9.9 9.9 0 0 0 5.19-1.46l1.59 1.59a.75.75 0 1 0 1.06-1.06l-16-16a.75.75 0 0 0-1.06 0ZM10 15a8.37 8.37 0 0 1-7-5 8.8 8.8 0 0 1 2.38-3.2l1.45 1.44A3 3 0 0 0 10 13a2.98 2.98 0 0 0 1.24-.27l1.14 1.14A8.4 8.4 0 0 1 10 15Zm7-5a8.8 8.8 0 0 0-1.3-2.08l-1.06 1.06c.26.31.49.65.69 1.02a8.37 8.37 0 0 1-2.1 2.72l1.06 1.06A10.07 10.07 0 0 0 17 10ZM13 10a3 3 0 0 0-3-3 2.98 2.98 0 0 0-1.18.24L10 8.44V8a1 1 0 0 1 1-1 .98.98 0 0 1 .74.33l1.07-1.07A3 3 0 0 0 7.27 9.6l1.06 1.06A1 1 0 0 1 9 10a1 1 0 0 1-1-1v-.18l-1.27-1.27A3 3 0 0 0 13 10Z" />
            </svg>
          )}
        </button>
      </div>

      <p className="text-[10px] text-zinc-700 leading-relaxed">
        Your key is sent directly to the server and never stored. Leave blank to
        use the default server key if configured.
      </p>
    </div>
  );
}
