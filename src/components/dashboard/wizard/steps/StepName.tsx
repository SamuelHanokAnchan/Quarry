"use client";

export default function StepName({
  value,
  onChange,
  onEnter,
}: {
  value: string;
  onChange: (v: string) => void;
  onEnter: () => void;
}) {
  return (
    <div className="flex flex-col gap-2 sm:gap-3">
      <h2 className="text-lg font-extrabold tracking-tight text-white sm:text-2xl">
        What should we call this project?
      </h2>
      <p className="text-xs text-white/50 sm:text-sm">
        Pick something you&apos;ll recognize later — you can always rename it.
      </p>

      <input
        autoFocus
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            onEnter();
          }
        }}
        placeholder="e.g. Defect Detection Training Set"
        className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.02] px-3.5 py-3 text-sm text-white placeholder:text-white/25 focus:border-accent/40 focus:outline-none sm:mt-4 sm:px-4 sm:py-3.5 sm:text-lg"
      />
    </div>
  );
}
