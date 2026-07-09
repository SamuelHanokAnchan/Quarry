"use client";

import { Pencil } from "lucide-react";
import type { ProjectFormData } from "../types";
import { PURPOSE_PROFILES } from "../purposeProfiles";

export default function StepReview({
  data,
  onEdit,
}: {
  data: ProjectFormData;
  onEdit: (step: number) => void;
}) {
  const profile = data.purpose ? PURPOSE_PROFILES[data.purpose] : undefined;

  const rows: { label: string; value: string; step: number }[] = [
    { label: "Name", value: data.name || "—", step: 0 },
    { label: "Description", value: data.description || "—", step: 1 },
    { label: "Purpose", value: data.purpose ?? "—", step: 2 },
    { label: "Dataset type", value: data.datasetType ?? "—", step: 2 },
    { label: "Output format", value: data.outputFormat.length > 0 ? data.outputFormat.join(", ") : "—", step: 2 },
    { label: "Record count", value: data.recordCount ?? "—", step: 2 },
    ...(profile && data.followUp
      ? [{ label: profile.followUpLabel, value: data.followUp, step: 2 }]
      : []),
    // Advanced fields are all optional — only show the ones actually set.
    ...(data.qualityTier ? [{ label: "Quality tier", value: data.qualityTier, step: 2 }] : []),
    ...(data.verification ? [{ label: "Verification", value: data.verification, step: 2 }] : []),
    ...(data.missingDataTolerance
      ? [{ label: "Missing data", value: data.missingDataTolerance, step: 2 }]
      : []),
    ...(data.duplicateHandling
      ? [{ label: "Duplicate handling", value: data.duplicateHandling, step: 2 }]
      : []),
    ...(data.usageRights ? [{ label: "Usage rights", value: data.usageRights, step: 2 }] : []),
    ...(data.sourceRestrictions
      ? [{ label: "Source restrictions", value: data.sourceRestrictions, step: 2 }]
      : []),
    ...(data.syntheticTolerance
      ? [{ label: "Synthetic data", value: data.syntheticTolerance, step: 2 }]
      : []),
    ...(data.aiLabeling ? [{ label: "AI content labeling", value: data.aiLabeling, step: 2 }] : []),
    { label: "Existing data", value: data.file?.name ?? "None attached", step: 3 },
  ];

  return (
    <div className="flex flex-col gap-2 sm:gap-3">
      <h2 className="text-lg font-extrabold tracking-tight text-white sm:text-2xl">
        Review before you create it
      </h2>
      <p className="text-xs text-white/50 sm:text-sm">
        Quarry starts planning as soon as you create the project.
      </p>

      <div className="mt-2 divide-y divide-white/5 overflow-hidden rounded-xl border border-white/10 bg-white/[0.02] sm:mt-4">
        {rows.map((row) => (
          <div key={row.label} className="flex items-start justify-between gap-3 px-3.5 py-3 sm:gap-4 sm:px-4 sm:py-3.5">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-white/30 sm:text-xs">
                {row.label}
              </p>
              <p className="mt-0.5 line-clamp-2 text-xs text-white/80 sm:mt-1 sm:text-sm">
                {row.value}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onEdit(row.step)}
              className="flex shrink-0 items-center gap-1 text-[11px] text-white/40 transition-colors hover:text-accent sm:text-xs"
            >
              <Pencil className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
              Edit
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
