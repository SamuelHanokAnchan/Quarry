import Link from "next/link";
import { FolderPlus, Plus } from "lucide-react";

const SUGGESTIONS = [
  "50,000 labeled images for a defect-detection model",
  "10,000 voice clips labeled by speaker emotion",
  "Realistic employee records for an SQL database",
  "Quarterly earnings for public tech companies since 2019",
];

export default function DashboardPage() {
  return (
    <>
      <header className="flex h-16 shrink-0 items-center border-b border-white/5 pl-16 pr-8 md:pl-8">
        <h1 className="text-sm font-semibold text-white/80">Projects</h1>
      </header>

      <main className="scrollbar-hide flex flex-1 flex-col items-center justify-center overflow-y-auto px-6 py-12 text-center">
        <div className="liquid-glass-border flex h-16 w-16 items-center justify-center rounded-2xl bg-white/[0.03]">
          <FolderPlus size={26} className="text-accent" />
        </div>

        <h2 className="mt-6 text-2xl font-extrabold tracking-tight text-white md:text-3xl">
          Create your first project
        </h2>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-white/55">
          A project keeps one dataset request organized — its description,
          its configuration, and everything Quarry builds for it — so you can
          pick up exactly where you left off.
        </p>

        <Link
          href="/dashboard/new"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-bold uppercase tracking-wide text-background transition-transform hover:scale-[1.03]"
        >
          <Plus size={18} />
          New Project
        </Link>

        <div className="mt-12 w-full max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-white/30">
            Or start from an example
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {SUGGESTIONS.map((s) => (
              <span
                key={s}
                className="rounded-full border border-white/10 bg-white/[0.02] px-4 py-2 text-xs text-white/55"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
