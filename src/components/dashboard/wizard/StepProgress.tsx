"use client";

import { motion } from "framer-motion";

const STEPS = ["Name", "Describe", "Configure", "Upload", "Review"];

export default function StepProgress({ current }: { current: number }) {
  return (
    <div className="flex items-center gap-1.5 sm:gap-2">
      {STEPS.map((label, i) => (
        <div key={label} className="flex flex-1 flex-col gap-1.5 sm:gap-2">
          <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full rounded-full bg-accent"
              initial={false}
              animate={{ width: i <= current ? "100%" : "0%" }}
              transition={{ duration: 0.45, ease: [0.21, 0.47, 0.32, 0.98] }}
            />
          </div>
          <span
            className={`hidden text-[11px] font-medium uppercase tracking-wide transition-colors sm:block ${
              i <= current ? "text-white/70" : "text-white/25"
            }`}
          >
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}
