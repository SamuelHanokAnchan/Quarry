"use client";

import { useRef } from "react";
import { File as FileIcon, UploadCloud, X } from "lucide-react";

export default function StepUpload({
  file,
  onChange,
}: {
  file: File | null;
  onChange: (f: File | null) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="flex flex-col gap-2 sm:gap-3">
      <h2 className="text-lg font-extrabold tracking-tight text-white sm:text-2xl">
        Have existing data? <span className="text-white/40">(Optional)</span>
      </h2>
      <p className="text-xs text-white/50 sm:text-sm">
        Upload a partial dataset and Quarry can expand it, fill gaps, and keep
        the structure consistent.
      </p>

      <input
        ref={inputRef}
        type="file"
        className="hidden"
        onChange={(e) => onChange(e.target.files?.[0] ?? null)}
      />

      {!file ? (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="liquid-glass-border mt-2 flex flex-col items-center gap-2 rounded-2xl border border-dashed border-white/15 bg-white/[0.01] px-4 py-8 text-center transition-colors hover:bg-white/[0.03] sm:mt-4 sm:gap-3 sm:px-6 sm:py-14"
        >
          <UploadCloud className="h-5 w-5 text-accent sm:h-6 sm:w-6" />
          <span className="text-xs text-white/70 sm:text-sm">Drag a file here, or click to browse</span>
          <span className="text-[11px] text-white/30 sm:text-xs">CSV, Excel, JSON, or SQL dump</span>
        </button>
      ) : (
        <div className="mt-2 flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] px-3.5 py-3 sm:mt-4 sm:px-4 sm:py-3.5">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <FileIcon className="h-4 w-4 shrink-0 text-accent sm:h-[18px] sm:w-[18px]" />
            <span className="truncate text-xs text-white/80 sm:text-sm">{file.name}</span>
          </div>
          <button
            type="button"
            onClick={() => onChange(null)}
            className="shrink-0 text-white/40 transition-colors hover:text-white"
          >
            <X className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
