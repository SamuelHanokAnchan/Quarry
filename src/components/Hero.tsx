"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import BackgroundVideo from "./BackgroundVideo";
import { CenterGlow, GridLines } from "./HeroOverlays";
import LiquidGlassCard from "./LiquidGlassCard";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] as const },
  },
};

export default function Hero() {
  return (
    <section className="relative flex min-h-screen w-full items-center overflow-hidden bg-background">
      <BackgroundVideo />
      <CenterGlow />
      <GridLines />

      <motion.div
        initial="hidden"
        animate="show"
        variants={container}
        className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-start px-6 pt-32 pb-20 md:px-10"
      >
        <motion.div variants={item}>
          <LiquidGlassCard />
        </motion.div>

        <motion.p
          variants={item}
          className="font-jakarta text-[11px] font-bold uppercase tracking-[0.15em] text-accent"
        >
          Intelligent Data Acquisition
        </motion.p>

        <motion.h1
          variants={item}
          className="mt-4 max-w-4xl font-inter text-[clamp(2.5rem,8vw,4.5rem)] font-extrabold uppercase leading-[1.05] tracking-tight text-white"
        >
          Describe the data you need
          <span className="text-accent">.</span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-6 max-w-[512px] text-[14px] leading-relaxed text-white/70"
        >
          Tell Quarry what you&apos;re building. It tracks down the data,
          stitches the sources together, and hands you something you can
          actually put into production — no weeks lost to spreadsheets first.
        </motion.p>

        <motion.a
          variants={item}
          href="#get-started"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="group mt-10 inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-background"
        >
          Get Started
          <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
        </motion.a>
      </motion.div>
    </section>
  );
}
