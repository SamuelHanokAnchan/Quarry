"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  FolderPlus,
  MessageSquare,
  SlidersHorizontal,
  UploadCloud,
  Brain,
  Globe,
  Sparkles,
  Wand2,
  Eye,
  PackageCheck,
  type LucideIcon,
} from "lucide-react";
import Reveal from "../Reveal";
import SectionHeading from "../SectionHeading";

const STEPS: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: "Create a Project",
    description:
      "Give it a name and Quarry keeps everything tied to it — every version, every request, easy to find later.",
    icon: FolderPlus,
  },
  {
    title: "Describe the Dataset",
    description:
      "Tell it what the data is for and what should be in it, in plain language. No special syntax to learn.",
    icon: MessageSquare,
  },
  {
    title: "Configure the Dataset",
    description:
      "Dial in the specifics — format, columns, labels, row count, language, region, date range.",
    icon: SlidersHorizontal,
  },
  {
    title: "Upload Existing Data",
    description:
      "Already have something started? Hand it over. Quarry studies the structure and grows it without breaking the pattern.",
    icon: UploadCloud,
  },
  {
    title: "Intelligent Planning",
    description:
      "Nothing gets generated on impulse. Quarry figures out what already exists and which sources to trust first.",
    icon: Brain,
  },
  {
    title: "Data Discovery",
    description:
      "It digs through open datasets, public APIs, government records, Kaggle, Hugging Face, GitHub — wherever the pieces are hiding.",
    icon: Globe,
  },
  {
    title: "Cleaning & Standardization",
    description:
      "Duplicates gone, gaps patched, labels made consistent. By the time you see it, it's already tidy.",
    icon: Sparkles,
  },
  {
    title: "AI Augmentation",
    description:
      "What's real stays real. AI only steps in for what genuinely can't be found — and says so when it can't be done reliably.",
    icon: Wand2,
  },
  {
    title: "Preview",
    description:
      "You check a small sample before Quarry commits to generating the full run.",
    icon: Eye,
  },
  {
    title: "Final Delivery",
    description:
      "It lands in the format you asked for. Nothing left for you to fix.",
    icon: PackageCheck,
  },
];

export default function HowItWorks() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.35"],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="how-it-works"
      className="scroll-mt-24 border-t border-white/5 bg-background py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal>
          <SectionHeading
            eyebrow="How Quarry Works"
            heading="From a sentence to a dataset you can ship."
            description="Ten steps happen behind the scenes. You only have to do the first one — describe what you need."
          />
        </Reveal>

        <div ref={containerRef} className="relative mt-16">
          <div className="absolute left-[19px] top-2 bottom-2 w-px bg-white/10 md:left-[23px]" />
          <motion.div
            style={{ scaleY, transformOrigin: "top" }}
            className="absolute left-[19px] top-2 bottom-2 w-px bg-accent md:left-[23px]"
          />

          <ol className="flex flex-col gap-10">
            {STEPS.map((step, i) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.title} delay={0} y={24}>
                  <li className="relative flex gap-6 pl-0">
                    <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-background md:h-12 md:w-12">
                      <Icon size={18} className="text-accent" />
                    </div>

                    <div className="pt-1">
                      <p className="font-jakarta text-xs font-bold text-white/40">
                        STEP {String(i + 1).padStart(2, "0")}
                      </p>
                      <h3 className="mt-1 text-lg font-bold text-white md:text-xl">
                        {step.title}
                      </h3>
                      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/55">
                        {step.description}
                      </p>
                    </div>
                  </li>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
