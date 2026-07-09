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
const DATASET_TYPES = ["Text", "Images", "Audio", "Video", "Hybrid"];

// Output format depends on what kind of content it is — a CSV/SQL export
// only makes sense for Text, an audio file only for Audio, etc. Hybrid (or
// no type picked yet) shows everything since it could be any mix.
const OUTPUT_FORMATS_BY_TYPE: Record<string, string[]> = {
  Text: ["CSV", "Excel", "SQL", "JSON", "PDF", "Word"],
  Images: ["Images", "PDF", "JSON"],
  Audio: ["Audio", "JSON"],
  Video: ["Video", "JSON"],
  Hybrid: ["CSV", "Excel", "SQL", "JSON", "PDF", "Word", "Images", "Audio", "Video"],
};
const ALL_OUTPUT_FORMATS = OUTPUT_FORMATS_BY_TYPE.Hybrid;

function getFormatsForType(type: string | null): string[] {
  if (!type) return ALL_OUTPUT_FORMATS;
  return OUTPUT_FORMATS_BY_TYPE[type] ?? ALL_OUTPUT_FORMATS;
}

const RECORD_COUNTS = ["100", "1,000", "10,000", "50,000", "100,000+"];
const LANGUAGES = ["English", "Spanish", "French", "German", "Multiple"];
const REGIONS = ["Global", "North America", "Europe", "Asia", "Not important"];

const QUALITY_TIERS = ["Standard", "High", "Premium", "Research Grade"];
const VERIFICATION_LEVELS = ["AI Verified", "Source Verified", "Human Verified"];
const MISSING_DATA_TOLERANCE = ["No missing values", "Up to 5% missing", "Up to 10% missing"];
const DUPLICATE_HANDLING = [
  "Remove exact duplicates",
  "Remove similar duplicates",
  "Merge similar records",
  "Keep duplicates",
];
const USAGE_RIGHTS = ["Commercial use allowed", "Personal use only", "Research only", "Educational use only"];
const SOURCE_RESTRICTIONS = ["Open-source only", "Government / public data only", "Exclude paid APIs"];
const SYNTHETIC_TOLERANCE = [
  "No AI-generated data",
  "AI fills missing values only",
  "Hybrid (real + AI)",
  "Mostly AI-generated",
];
const AI_LABELING = ["Label AI-generated records", "Don't label them", "Separate real and synthetic datasets"];

// Record count spans orders of magnitude (100 to 1,000,000+), so the slider
// works on a log10 scale rather than linear — a linear slider would waste
// most of its range on the low end.
const SLIDER_MIN_EXP = 2; // 10^2 = 100
const SLIDER_MAX_EXP = 6; // 10^6 = 1,000,000

function formatRecordCount(n: number): string {
  if (n >= 1_000_000) return "1,000,000+";
  const rounded =
    n < 1_000 ? Math.round(n / 10) * 10 : n < 10_000 ? Math.round(n / 100) * 100 : Math.round(n / 1000) * 1000;
  return rounded.toLocaleString("en-US");
}

function parseRecordCount(value: string | null): number | null {
  if (!value) return null;
  const n = Number(value.replace(/[,+]/g, ""));
  return Number.isFinite(n) && n > 0 ? n : null;
}

const MAX_HYBRID_FORMATS = 3;

interface ConfigureFields {
  purpose: string | null;
  datasetType: string | null;
  outputFormat: string[];
  recordCount: string | null;
  language: string | null;
  region: string | null;
  followUp: string | null;
  qualityTier: string | null;
  verification: string | null;
  missingDataTolerance: string | null;
  duplicateHandling: string | null;
  usageRights: string | null;
  sourceRestrictions: string | null;
  syntheticTolerance: string | null;
  aiLabeling: string | null;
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
  const prevType = useRef(data.datasetType);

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

  // When dataset type changes, drop output formats that no longer apply
  // (e.g. switching from Text to Audio shouldn't leave "Excel" selected),
  // and cap back down to one format when leaving Hybrid's multi-select.
  useEffect(() => {
    if (prevType.current === data.datasetType) return;
    prevType.current = data.datasetType;

    const allowed = getFormatsForType(data.datasetType);
    let next = data.outputFormat.filter((f) => allowed.includes(f));
    if (data.datasetType !== "Hybrid" && next.length > 1) {
      next = next.slice(0, 1);
    }
    if (next.length !== data.outputFormat.length) {
      onChange({ outputFormat: next });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data.datasetType]);

  const isHybrid = data.datasetType === "Hybrid";

  function handleFormatSelect(label: string) {
    if (!isHybrid) {
      onChange({ outputFormat: [label] });
      return;
    }
    const current = data.outputFormat;
    if (current.includes(label)) {
      onChange({ outputFormat: current.filter((f) => f !== label) });
    } else if (current.length < MAX_HYBRID_FORMATS) {
      onChange({ outputFormat: [...current, label] });
    }
  }

  const typeOptions = sortByRecommended(DATASET_TYPES, profile?.recommendedTypes);
  const formatOptions = sortByRecommended(getFormatsForType(data.datasetType), profile?.recommendedFormats);
  const formatHint = [
    profile ? `Recommended for ${data.purpose}` : null,
    isHybrid ? `Select up to ${MAX_HYBRID_FORMATS} (${data.outputFormat.length}/${MAX_HYBRID_FORMATS})` : null,
  ]
    .filter(Boolean)
    .join(" · ");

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

      <Field label="Output format" hint={formatHint || undefined}>
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {formatOptions.map(({ label, recommended }) => (
            <PillOption
              key={label}
              label={label}
              selected={data.outputFormat.includes(label)}
              recommended={recommended}
              onClick={() => handleFormatSelect(label)}
            />
          ))}
        </div>
      </Field>

      <Field label="Roughly how many records?">
        <PillGrid
          options={RECORD_COUNTS.map((label) => ({ label, recommended: false }))}
          value={data.recordCount}
          onSelect={(v) => onChange({ recordCount: v })}
        />
        <RecordCountSlider value={data.recordCount} onChange={(v) => onChange({ recordCount: v })} />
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

          <GroupLabel>Data quality</GroupLabel>
          <Field label="Quality tier">
            <PillGrid
              options={QUALITY_TIERS.map((label) => ({ label, recommended: false }))}
              value={data.qualityTier}
              onSelect={(v) => onChange({ qualityTier: v === data.qualityTier ? null : v })}
            />
          </Field>
          <Field label="Verification">
            <PillGrid
              options={VERIFICATION_LEVELS.map((label) => ({ label, recommended: false }))}
              value={data.verification}
              onSelect={(v) => onChange({ verification: v === data.verification ? null : v })}
            />
          </Field>
          <Field label="Missing data">
            <PillGrid
              options={MISSING_DATA_TOLERANCE.map((label) => ({ label, recommended: false }))}
              value={data.missingDataTolerance}
              onSelect={(v) =>
                onChange({ missingDataTolerance: v === data.missingDataTolerance ? null : v })
              }
            />
          </Field>
          <Field label="Duplicate handling">
            <PillGrid
              options={DUPLICATE_HANDLING.map((label) => ({ label, recommended: false }))}
              value={data.duplicateHandling}
              onSelect={(v) => onChange({ duplicateHandling: v === data.duplicateHandling ? null : v })}
            />
          </Field>

          <GroupLabel>Licensing & sourcing</GroupLabel>
          <Field label="Usage rights">
            <PillGrid
              options={USAGE_RIGHTS.map((label) => ({ label, recommended: false }))}
              value={data.usageRights}
              onSelect={(v) => onChange({ usageRights: v === data.usageRights ? null : v })}
            />
          </Field>
          <Field label="Source restrictions">
            <PillGrid
              options={SOURCE_RESTRICTIONS.map((label) => ({ label, recommended: false }))}
              value={data.sourceRestrictions}
              onSelect={(v) =>
                onChange({ sourceRestrictions: v === data.sourceRestrictions ? null : v })
              }
            />
          </Field>

          <GroupLabel>AI generation</GroupLabel>
          <Field label="Synthetic data">
            <PillGrid
              options={SYNTHETIC_TOLERANCE.map((label) => ({ label, recommended: false }))}
              value={data.syntheticTolerance}
              onSelect={(v) => onChange({ syntheticTolerance: v === data.syntheticTolerance ? null : v })}
            />
          </Field>
          <Field label="AI content labeling">
            <PillGrid
              options={AI_LABELING.map((label) => ({ label, recommended: false }))}
              value={data.aiLabeling}
              onSelect={(v) => onChange({ aiLabeling: v === data.aiLabeling ? null : v })}
            />
          </Field>
        </div>
      )}
    </div>
  );
}

function GroupLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="border-t border-white/5 pt-4 text-[11px] font-bold uppercase tracking-wider text-white/40 first:border-t-0 first:pt-0 sm:text-xs">
      {children}
    </p>
  );
}

function Field({
  label,
  hint,
  icon,
  children,
}: {
  label: string;
  hint?: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-2 flex flex-wrap items-center gap-1.5 sm:mb-3 sm:gap-2">
        {icon}
        <p className="text-[11px] font-semibold uppercase tracking-wider text-white/30 sm:text-xs">
          {label}
        </p>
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

function RecordCountSlider({
  value,
  onChange,
}: {
  value: string | null;
  onChange: (v: string) => void;
}) {
  const parsed = parseRecordCount(value);
  const exponent = parsed ? Math.log10(parsed) : SLIDER_MIN_EXP;

  return (
    <div className="mt-3">
      <div className="flex items-center justify-between text-[11px] text-white/40 sm:text-xs">
        <span>Or drag for an exact number</span>
        <span className={parsed ? "font-semibold text-accent" : "text-white/30"}>
          {parsed ? `≈ ${formatRecordCount(parsed)}` : "Not set"}
        </span>
      </div>
      <input
        type="range"
        min={SLIDER_MIN_EXP}
        max={SLIDER_MAX_EXP}
        step={0.02}
        value={exponent}
        onChange={(e) => {
          const raw = Math.pow(10, parseFloat(e.target.value));
          onChange(formatRecordCount(raw));
        }}
        className="mt-2 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/10 accent-accent"
      />
    </div>
  );
}
