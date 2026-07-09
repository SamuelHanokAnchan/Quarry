"use client";

import { Check, Sparkles } from "lucide-react";

export default function PillOption({
  label,
  selected,
  recommended,
  onClick,
}: {
  label: string;
  selected: boolean;
  recommended?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs transition-colors sm:gap-1.5 sm:px-4 sm:py-2 sm:text-sm ${
        selected
          ? "border-accent bg-accent/10 text-white"
          : recommended
            ? "recommended-ring border-transparent bg-white/[0.03] text-white/80"
            : "border-white/10 bg-white/[0.02] text-white/60 hover:border-white/20 hover:text-white"
      }`}
    >
      {selected && <Check className="h-3 w-3 shrink-0 text-accent sm:h-3.5 sm:w-3.5" />}
      {!selected && recommended && (
        <Sparkles className="h-2.5 w-2.5 shrink-0 text-accent sm:h-3 sm:w-3" />
      )}
      {label}
    </button>
  );
}
