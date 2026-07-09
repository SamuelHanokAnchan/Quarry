"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Loader2, X } from "lucide-react";
import StepProgress from "./StepProgress";
import StepName from "./steps/StepName";
import StepDescribe from "./steps/StepDescribe";
import StepConfigure from "./steps/StepConfigure";
import StepUpload from "./steps/StepUpload";
import StepReview from "./steps/StepReview";
import { initialFormData, type ProjectFormData } from "./types";

const STEP_COUNT = 5;

const variants = {
  enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 24 : -24 }),
  center: { opacity: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -24 : 24 }),
};

export default function ProjectWizard() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [data, setData] = useState<ProjectFormData>(() => ({
    ...initialFormData,
    description: searchParams.get("prompt") ?? "",
  }));

  const canProceed =
    (step === 0 && data.name.trim().length > 0) ||
    (step === 1 && data.description.trim().length > 0) ||
    (step === 2 && !!data.datasetType && !!data.recordCount) ||
    step === 3 ||
    step === 4;

  function goNext() {
    if (step === STEP_COUNT - 1) {
      handleSubmit();
      return;
    }
    setDirection(1);
    setStep((s) => Math.min(s + 1, STEP_COUNT - 1));
  }

  function handleEnter() {
    if (canProceed && !submitting) goNext();
  }

  function goBack() {
    setDirection(-1);
    setStep((s) => Math.max(s - 1, 0));
  }

  function jumpTo(target: number) {
    setDirection(target > step ? 1 : -1);
    setStep(target);
  }

  async function handleSubmit() {
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1200));
    router.push("/dashboard");
  }

  return (
    <div className="scrollbar-hide mx-auto flex w-full max-w-2xl flex-1 flex-col overflow-y-auto py-5 pl-16 pr-4 sm:py-8 md:px-6 md:py-12">
      <div className="flex items-center justify-between">
        <h1 className="text-xs font-semibold text-white/50 sm:text-sm">New Project</h1>
        <Link href="/dashboard" className="text-white/40 transition-colors hover:text-white">
          <X className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
        </Link>
      </div>

      <div className="mt-4 sm:mt-6">
        <StepProgress current={step} />
      </div>

      <div className="relative mt-6 flex-1 sm:mt-10">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={step}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.35, ease: [0.21, 0.47, 0.32, 0.98] }}
          >
            {step === 0 && (
              <StepName
                value={data.name}
                onChange={(name) => setData((d) => ({ ...d, name }))}
                onEnter={handleEnter}
              />
            )}
            {step === 1 && (
              <StepDescribe
                value={data.description}
                onChange={(description) => setData((d) => ({ ...d, description }))}
                onEnter={handleEnter}
              />
            )}
            {step === 2 && (
              <StepConfigure data={data} onChange={(patch) => setData((d) => ({ ...d, ...patch }))} />
            )}
            {step === 3 && (
              <StepUpload file={data.file} onChange={(file) => setData((d) => ({ ...d, file }))} />
            )}
            {step === 4 && <StepReview data={data} onEdit={jumpTo} />}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-white/5 pt-4 sm:mt-10 sm:pt-6">
        <button
          type="button"
          onClick={goBack}
          disabled={step === 0 || submitting}
          className="flex items-center gap-1 text-xs text-white/50 transition-colors hover:text-white disabled:pointer-events-none disabled:opacity-0 sm:gap-1.5 sm:text-sm"
        >
          <ArrowLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          Back
        </button>

        <button
          type="button"
          onClick={goNext}
          disabled={!canProceed || submitting}
          className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2.5 text-xs font-bold uppercase tracking-wide text-background transition-transform hover:scale-[1.03] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100 sm:gap-2 sm:px-6 sm:py-3 sm:text-sm"
        >
          {submitting ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin sm:h-4 sm:w-4" />
              Creating
            </>
          ) : step === STEP_COUNT - 1 ? (
            <>
              <Check className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              Create Project
            </>
          ) : step === 3 && !data.file ? (
            <>
              Skip
              <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </>
          ) : (
            <>
              Next
              <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
