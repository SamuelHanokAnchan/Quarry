"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import Reveal from "../Reveal";
import SectionHeading from "../SectionHeading";

const REPORT_ITEMS = [
  "Percentage of real-world data",
  "Percentage of AI-generated data",
  "Sources used",
  "Cleaning operations performed",
  "Duplicate removal",
  "Missing value handling",
  "Schema transformations",
  "Licensing information, where available",
  "Any limitations or warnings",
];

export default function Transparency() {
  return (
    <section
      id="transparency"
      className="scroll-mt-24 border-t border-white/5 bg-background py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <Reveal>
            <SectionHeading
              eyebrow="Transparency"
              heading="No black boxes. Ever."
              description="Every dataset comes with a receipt — what's real, what's generated, and every step taken in between. A slightly lower number you can trust beats a perfect one you can't."
            />
          </Reveal>

          <Reveal delay={0.15}>
            <div className="liquid-glass-border rounded-2xl bg-white/[0.02] p-8">
              <p className="text-sm text-white/50">Dataset Report</p>

              <div className="mt-4 flex items-center justify-between text-sm text-white">
                <span>Real-world data</span>
                <span className="font-bold text-accent">92%</span>
              </div>
              <div className="mt-2 flex h-2 w-full overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full bg-accent"
                  initial={{ width: 0 }}
                  whileInView={{ width: "92%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
                />
              </div>
              <div className="mt-2 flex items-center justify-between text-xs text-white/40">
                <span>Sourced &amp; verified</span>
                <span>8% AI-completed</span>
              </div>

              <div className="mt-6 border-t border-white/10 pt-6">
                <p className="text-xs font-bold uppercase tracking-[0.1em] text-white/50">
                  Included in every report
                </p>
                <ul className="mt-4 flex flex-col gap-3">
                  {REPORT_ITEMS.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm text-white/70">
                      <CheckCircle2 size={15} className="shrink-0 text-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
