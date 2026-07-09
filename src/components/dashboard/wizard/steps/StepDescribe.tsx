"use client";

const SUGGESTIONS = [
  "50,000 labeled images for a defect-detection computer vision model.",
  "An SQL database of 10,000 realistic employee records for a mid-size company.",
  "Voice recordings labeled by speaker emotion for an audio classifier.",
];

export default function StepDescribe({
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
        What do you need, and what&apos;s it for?
      </h2>
      <p className="text-xs text-white/50 sm:text-sm">
        Write it like you&apos;re explaining it to a colleague — topic,
        purpose, anything specific it has to include.
      </p>

      <textarea
        autoFocus
        rows={4}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            onEnter();
          }
        }}
        placeholder="Describe the dataset you need... (Shift + Enter for a new line)"
        className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-white/[0.02] px-3.5 py-3 text-sm leading-relaxed text-white placeholder:text-white/25 focus:border-accent/40 focus:outline-none sm:mt-4 sm:px-4 sm:py-3.5 sm:text-[15px]"
      />

      <div className="mt-1 sm:mt-2">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-white/30 sm:text-xs">
          Need a starting point?
        </p>
        <div className="mt-2 flex flex-col gap-1.5 sm:mt-3 sm:gap-2">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => onChange(s)}
              className="rounded-xl border border-white/10 bg-white/[0.02] px-3 py-2.5 text-left text-xs text-white/60 transition-colors hover:border-accent/30 hover:text-white sm:px-4 sm:py-3 sm:text-sm"
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
