export interface ProjectFormData {
  name: string;
  description: string;
  datasetType: string | null;
  purpose: string | null;
  /** Single format normally; Hybrid dataset type allows up to 3. */
  outputFormat: string[];
  recordCount: string | null;
  language: string | null;
  region: string | null;
  followUp: string | null;
  // Advanced — all optional, nothing selected by default.
  qualityTier: string | null;
  verification: string | null;
  missingDataTolerance: string | null;
  duplicateHandling: string | null;
  usageRights: string | null;
  sourceRestrictions: string | null;
  syntheticTolerance: string | null;
  aiLabeling: string | null;
  file: File | null;
}

export const initialFormData: ProjectFormData = {
  name: "",
  description: "",
  datasetType: null,
  purpose: null,
  outputFormat: [],
  recordCount: null,
  language: null,
  region: null,
  followUp: null,
  qualityTier: null,
  verification: null,
  missingDataTolerance: null,
  duplicateHandling: null,
  usageRights: null,
  sourceRestrictions: null,
  syntheticTolerance: null,
  aiLabeling: null,
  file: null,
};
