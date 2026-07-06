import { Clock } from "lucide-react";
import Reveal from "../Reveal";
import SectionHeading from "../SectionHeading";

const MANUAL_STEPS = [
  "Search for audio datasets",
  "Search for chord annotations",
  "Download multiple datasets",
  "Check if they are compatible",
  "Merge them together",
  "Remove duplicates",
  "Fix missing information",
  "Convert everything into one consistent format",
];

const PAIN_POINTS = [
  {
    who: "Researchers",
    detail: "End up piecing datasets together from a dozen scattered repositories.",
  },
  {
    who: "Marketing teams",
    detail: "Lose entire weeks assembling a single lead list.",
  },
  {
    who: "Companies",
    detail: "Need customer data organized, not another folder of raw exports.",
  },
  {
    who: "Developers",
    detail: "Need test data that behaves like the real thing — and it rarely does.",
  },
  {
    who: "Students",
    detail: "Just need something usable before the deadline, not a research project of its own.",
  },
  {
    who: "Analysts",
    detail: "Get handed numbers with no structure and have to build the structure themselves.",
  },
];

export default function Problem() {
  return (
    <section id="product" className="scroll-mt-24 border-t border-white/5 bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal>
          <SectionHeading
            eyebrow="The Problem"
            heading="Before the real work, there's always this."
            description="Doesn't matter if you're training a model or building a lead list — step one is always the same: hunting down data that's actually usable. It's slow, it's tedious, and it eats the time you meant to spend building."
          />
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-5">
          <Reveal delay={0.1} className="lg:col-span-2">
            <div className="liquid-glass-border h-full rounded-2xl bg-white/[0.02] p-8 transition-colors duration-300 hover:bg-white/[0.035]">
              <p className="text-sm text-white/50">Say someone wants to</p>
              <p className="mt-2 text-lg text-white">
                Train a model to predict a song&apos;s musical chord.
              </p>

              <ol className="mt-6 flex flex-col gap-3">
                {MANUAL_STEPS.map((step, i) => (
                  <li key={step} className="flex items-start gap-3 text-sm text-white/60">
                    <span className="mt-0.5 font-jakarta text-xs font-bold text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>

              <div className="mt-6 flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs text-white/70">
                <Clock size={14} className="text-accent" />
                All before a single line of training code runs.
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-3">
            {PAIN_POINTS.map((point, i) => (
              <Reveal key={point.who} delay={0.15 + i * 0.06}>
                <div className="liquid-glass-border h-full rounded-2xl bg-white/[0.02] p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.035]">
                  <p className="text-base font-semibold text-white">{point.who}</p>
                  <p className="mt-2 text-sm leading-relaxed text-white/55">
                    {point.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.2}>
          <p className="mt-10 max-w-2xl text-sm text-white/50">
            The data&apos;s out there somewhere. It&apos;s just scattered across
            a hundred different shapes, formats, and half-finished exports.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
