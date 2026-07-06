"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Reveal from "../Reveal";

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden border-t border-white/5 bg-background py-28 md:py-36">
      <motion.div
        className="pointer-events-none absolute inset-x-0 top-0 flex justify-center opacity-60"
        animate={{ opacity: [0.45, 0.65, 0.45] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg width="900" height="360" viewBox="0 0 900 360" fill="none">
          <defs>
            <filter id="cta-glow-blur" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="25" />
            </filter>
            <radialGradient id="cta-glow-color" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#5ed29c" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#070b0a" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx="450" cy="80" rx="360" ry="140" fill="url(#cta-glow-color)" filter="url(#cta-glow-blur)" />
        </svg>
      </motion.div>

      <div className="relative mx-auto max-w-3xl px-6 text-center md:px-10">
        <Reveal>
          <p className="font-jakarta text-[11px] font-bold uppercase tracking-[0.15em] text-accent">
            The Vision
          </p>
          <h2 className="mt-4 font-inter text-3xl font-extrabold uppercase leading-[1.1] tracking-tight text-white sm:text-4xl md:text-5xl">
            Getting the right data shouldn&apos;t be the hardest part<span className="text-accent">.</span>
          </h2>
          <p className="mt-6 text-[15px] leading-relaxed text-white/60">
            The same way ChatGPT changed how people get answers, Quarry is
            trying to change how people get data. Say what you&apos;re after —
            the rest happens without you.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <motion.a
            href="#get-started"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="group mt-10 inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-background"
          >
            Get Started
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </motion.a>
        </Reveal>
      </div>
    </section>
  );
}
