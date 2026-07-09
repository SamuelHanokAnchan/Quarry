/**
 * One profile per Purpose — the single place adaptive behavior in the
 * Configure step reads from. Add a new Purpose's behavior here, not by
 * branching inside the step components.
 */
export interface PurposeProfile {
  recommendedTypes: string[];
  recommendedFormats: string[];
  followUpLabel: string;
  followUpOptions: string[];
  defaultLanguage?: string;
  defaultRegion?: string;
}

export const PURPOSE_PROFILES: Record<string, PurposeProfile> = {
  "AI model training": {
    recommendedTypes: ["Images", "Audio", "Text", "Video"],
    recommendedFormats: ["JSON", "CSV", "Images"],
    followUpLabel: "How should it be labeled?",
    followUpOptions: ["Unlabeled", "Classified", "Bounding boxes", "Segmented"],
    defaultLanguage: "English",
    defaultRegion: "Global",
  },
  "Academic research": {
    recommendedTypes: ["Text", "CSV", "PDF collections"],
    recommendedFormats: ["CSV", "PDF", "Word"],
    followUpLabel: "Do you need sources cited?",
    followUpOptions: ["Yes, with citations", "No, just the data"],
    defaultLanguage: "English",
    defaultRegion: "Global",
  },
  Marketing: {
    recommendedTypes: ["Text", "CSV"],
    recommendedFormats: ["CSV", "Excel", "JSON"],
    followUpLabel: "What tone should it lean toward?",
    followUpOptions: ["Mostly positive", "Realistic mix", "Mostly negative", "Doesn't matter"],
    defaultLanguage: "English",
    defaultRegion: "North America",
  },
  "Software testing": {
    recommendedTypes: ["SQL database", "CSV", "JSON"],
    recommendedFormats: ["CSV", "JSON", "SQL"],
    followUpLabel: "Should it include edge cases?",
    followUpOptions: ["Nulls & blanks", "Duplicates", "Malformed rows", "Clean data only"],
    defaultLanguage: "English",
    defaultRegion: "Not important",
  },
  "Business analytics": {
    recommendedTypes: ["CSV", "Excel", "SQL database"],
    recommendedFormats: ["Excel", "CSV", "SQL"],
    followUpLabel: "What time range matters most?",
    followUpOptions: ["Last 12 months", "Last 5 years", "All available history", "Doesn't matter"],
    defaultLanguage: "English",
    defaultRegion: "Global",
  },
  "Database population": {
    recommendedTypes: ["SQL database", "JSON", "CSV"],
    recommendedFormats: ["SQL", "JSON", "CSV"],
    followUpLabel: "Should records look realistic or randomized?",
    followUpOptions: ["Realistic & consistent", "Fully randomized", "Doesn't matter"],
    defaultLanguage: "English",
    defaultRegion: "Global",
  },
  "Internal company use": {
    recommendedTypes: ["Excel", "CSV", "Hybrid"],
    recommendedFormats: ["Excel", "CSV", "PDF"],
    followUpLabel: "Who's the primary audience?",
    followUpOptions: ["Leadership / exec summary", "Analysts / technical team", "Whole company"],
    defaultLanguage: "English",
    defaultRegion: "Global",
  },
};

/** Puts recommended options first, keeps the rest in their original order. */
export function sortByRecommended(options: string[], recommended: string[] = []) {
  if (recommended.length === 0) {
    return options.map((label) => ({ label, recommended: false }));
  }
  const recSet = new Set(recommended);
  const rec = options.filter((o) => recSet.has(o));
  const rest = options.filter((o) => !recSet.has(o));
  return [
    ...rec.map((label) => ({ label, recommended: true })),
    ...rest.map((label) => ({ label, recommended: false })),
  ];
}
