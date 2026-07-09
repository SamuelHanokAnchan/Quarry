"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Sparkles } from "lucide-react";
import PillOption from "../PillOption";
import { PURPOSE_PROFILES, sortByRecommended } from "../purposeProfiles";

const PURPOSES = [
  "AI model training",
  "Academic research",
  "Marketing",
  "Software testing",
  "Business analytics",
  "Database population",
  "Internal company use",
];
const DATASET_TYPES = [
  "Text",
  "Images",
  "Audio",
  "Video",
  "PDF collections",
  "SQL database",
  "CSV",
  "Excel",
  "JSON",
  "Hybrid",
];
const OUTPUT_FORMATS = ["CSV", "Excel", "SQL", "JSON", "PDF", "Word", "Images", "Audio", "Video"];
const RECORD_COUNTS = ["100", "1,000", "10,000", "50,000", "100,000+"];
const LANGUAGES = ["English", "Spanish", "French", "German", "Multiple"];
const REGIONS = ["Global", "North America", "Europe", "Asia", "Not important"];

interface ConfigureFields {
  purpose: string | null;
  datasetType: string | null;
  outputFormat: string | null;
  recordCount: string | null;
  language: string | null;
  region: string | null;
  followUp: string | null;
}

export default function StepConfigure({
  data,
  onChange,
}: {
  data: ConfigureFields;
  onChange: (patch: Partial<ConfigureFields>) => void;
}) {
  const [advancedOpen, setAdvancedOpen] = useState(false);
  const prevPurpose = useRef(data.purpose);

  const profile = data.purpose ? PURPOSE_PROFILES[data.purpose] : undefined;

  // When the purpose actually changes: clear a follow-up answer that no
  // longer applies, and fill Language/Region with sensible defaults —
  // but only for fields the user hasn't already set themselves.
  useEffect(() => {
    if (prevPurpose.current === data.purpose) return;

    const patch: Partial<ConfigureFields> = {};
    if (prevPurpose.current !== null) patch.followUp = null;

    const nextProfile = data.purpose ? PURPOSE_PROFILES[data.purpose] : undefined;
    if (nextProfile) {
      if (!data.language && nextProfile.defaultLanguage) patch.language = nextProfile.defaultLanguage;
      if (!data.region && nextProfile.defaultRegion) patch.region = nextProfile.defaultRegion;
    }

    prevPurpose.current = data.purpose;
    if (Object.keys(patch).length > 0) onChange(patch);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data.purpose]);

  const typeOptions = sortByRecommended(DATASET_TYPES, profile?.recommendedTypes);
  const formatOptions = sortByRecommended(OUTPUT_FORMATS, profile?.recommendedFormats);

  return (
    <div className="flex flex-col gap-4 sm:gap-6">
      <div>
        <h2 className="text-lg font-extrabold tracking-tight text-white sm:text-2xl">
          Configure the dataset
        </h2>
        <p className="mt-1 text-xs text-white/50 sm:mt-2 sm:text-sm">
          Pick what applies — nothing here is locked in.
        </p>
      </div>

      <Field label="Purpose">
        <PillGrid
          options={PURPOSES.map((label) => ({ label, recommended: false }))}
          value={data.purpose}
          onSelect={(v) => onChange({ purpose: v })}
        />
      </Field>

      <Field
        label="Dataset type"
        hint={profile ? `Recommended for ${data.purpose}` : undefined}
      >
        <PillGrid options={typeOptions} value={data.datasetType} onSelect={(v) => onChange({ datasetType: v })} />
      </Field>

      <Field
        label="Output format"
        hint={profile ? `Recommended for ${data.purpose}` : undefined}
      >
        <PillGrid options={formatOptions} value={data.outputFormat} onSelect={(v) => onChange({ outputFormat: v })} />
      </Field>

      <Field label="Roughly how many records?" required>
        <PillGrid
          options={RECORD_COUNTS.map((label) => ({ label, recommended: false }))}
          value={data.recordCount}
          onSelect={(v) => onChange({ recordCount: v })}
        />
      </Field>

      <AnimatePresence mode="wait">
        {profile && (
          <motion.div
            key={data.purpose}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
          >
            <Field
              label={profile.followUpLabel}
              icon={<Sparkles className="h-2.5 w-2.5 text-accent sm:h-3 sm:w-3" />}
            >
              <PillGrid
                options={profile.followUpOptions.map((label) => ({ label, recommended: false }))}
                value={data.followUp}
                onSelect={(v) => onChange({ followUp: v })}
              />
            </Field>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setAdvancedOpen((v) => !v)}
        className="flex items-center gap-1.5 self-start text-xs text-white/50 transition-colors hover:text-white sm:text-sm"
      >
        Advanced options
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-200 sm:h-[15px] sm:w-[15px] ${advancedOpen ? "rotate-180" : ""}`}
        />
      </button>

      {advancedOpen && (
        <div className="flex flex-col gap-4 rounded-xl border border-white/5 bg-white/[0.015] p-3.5 sm:gap-6 sm:p-5">
          <Field label="Language">
            <PillGrid
              options={LANGUAGES.map((label) => ({ label, recommended: false }))}
              value={data.language}
              onSelect={(v) => onChange({ language: v })}
            />
          </Field>
          <Field label="Region">
            <PillGrid
              options={REGIONS.map((label) => ({ label, recommended: false }))}
              value={data.region}
              onSelect={(v) => onChange({ region: v })}
            />
          </Field>
        </div>
      )}
    </div>
  );
}

function Field({
  label,
  hint,
  icon,
  required,
  children,
}: {
  label: string;
  hint?: string;
  icon?: React.ReactNode;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-2 flex flex-wrap items-center gap-1.5 sm:mb-3 sm:gap-2">
        {icon}
        <p className="text-[11px] font-semibold uppercase tracking-wider text-white/30 sm:text-xs">
          {label}
        </p>
        {required && (
          <span className="rounded-full border border-amber-400/25 bg-amber-400/10 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-amber-300/90 sm:text-[10px]">
            Required
          </span>
        )}
        {hint && (
          <span className="inline-flex items-center gap-1 text-[10px] font-medium normal-case tracking-normal text-accent/80 sm:text-[11px]">
            <Sparkles className="h-2.5 w-2.5 sm:h-[11px] sm:w-[11px]" />
            {hint}
          </span>
        )}
      </div>
      {children}
    </div>
  );
}

function PillGrid({
  options,
  value,
  onSelect,
}: {
  options: { label: string; recommended: boolean }[];
  value: string | null;
  onSelect: (v: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-1.5 sm:gap-2">
      {options.map(({ label, recommended }) => (
        <PillOption
          key={label}
          label={label}
          selected={value === label}
          recommended={recommended}
          onClick={() => onSelect(label)}
        />
      ))}
    </div>
  );
}
