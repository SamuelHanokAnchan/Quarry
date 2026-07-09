import { Suspense } from "react";
import ProjectWizard from "@/components/dashboard/wizard/ProjectWizard";

export default function NewProjectPage() {
  return (
    <Suspense>
      <ProjectWizard />
    </Suspense>
  );
}
