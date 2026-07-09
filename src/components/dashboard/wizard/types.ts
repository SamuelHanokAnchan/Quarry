export interface ProjectFormData {
  name: string;
  description: string;
  datasetType: string | null;
  purpose: string | null;
  outputFormat: string | null;
  recordCount: string | null;
  language: string | null;
  region: string | null;
  followUp: string | null;
  file: File | null;
}

export const initialFormData: ProjectFormData = {
  name: "",
  description: "",
  datasetType: null,
  purpose: null,
  outputFormat: null,
  recordCount: null,
  language: null,
  region: null,
  followUp: null,
  file: null,
};
