import { Check, X } from "lucide-react";
import Reveal from "../Reveal";
import SectionHeading from "../SectionHeading";

const TYPICAL = [
  "Generates fake data straight from a prompt",
  "No sourcing or verification",
  "Fine for quick tests, risky for production",
  "Presents synthetic data as if it were real",
];

const QUARRY = [
  "Looks for what already exists, first",
  "Only fabricates what it discloses",
  "Every source is tracked and reported",
  "Built to hold up outside a demo",
];

export default function WhyDifferent() {
  return (
    <section className="border-t border-white/5 bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Why Quarry"
            heading="It looks before it invents."
            description="Quarry isn't here to replace the data that already exists. It's here to find it, organize it, and fill in only what's genuinely missing."
          />
        </Reveal>

        <div className="mx-auto mt-16 grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
          <Reveal delay={0.1}>
            <div className="h-full rounded-2xl border border-white/10 bg-white/[0.015] p-8">
              <p className="text-sm font-semibold text-white/50">Typical AI Generators</p>
              <ul className="mt-5 flex flex-col gap-4">
                {TYPICAL.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-white/50">
                    <X size={16} className="mt-0.5 shrink-0 text-white/30" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="liquid-glass-border h-full rounded-2xl bg-white/[0.03] p-8">
              <p className="text-sm font-semibold text-accent">Quarry</p>
              <ul className="mt-5 flex flex-col gap-4">
                {QUARRY.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-white/85">
                    <Check size={16} className="mt-0.5 shrink-0 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
