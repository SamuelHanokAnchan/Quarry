import Reveal from "../Reveal";
import SectionHeading from "../SectionHeading";

const GROUPS = [
  {
    title: "Dataset Type",
    items: [
      "Text",
      "Images",
      "Audio",
      "Video",
      "PDF collections",
      "SQL databases",
      "CSV",
      "Excel",
      "JSON",
      "Hybrid datasets",
    ],
  },
  {
    title: "Purpose",
    items: [
      "AI model training",
      "Academic research",
      "Marketing",
      "Software testing",
      "Business analytics",
      "Database population",
      "Internal company use",
    ],
  },
  {
    title: "Output Format",
    items: ["CSV", "Excel", "SQL", "JSON", "PDF", "Word", "Images", "Audio", "Video"],
  },
];

const EXTRAS = [
  "Required columns",
  "Column names",
  "Labels",
  "Metadata",
  "Number of records",
  "Language",
  "Geographic region",
  "Date ranges",
];

export default function Capabilities() {
  return (
    <section className="border-t border-white/5 bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal>
          <SectionHeading
            eyebrow="Total Control"
            heading="Every setting is yours to choose."
            description="There's no default template. You decide the shape, and Quarry builds to it."
          />
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {GROUPS.map((group, i) => (
            <Reveal key={group.title} delay={i * 0.08}>
              <div className="liquid-glass-border h-full rounded-2xl bg-white/[0.02] p-8 transition-colors duration-300 hover:bg-white/[0.035]">
                <p className="font-jakarta text-xs font-bold uppercase tracking-[0.1em] text-white/50">
                  {group.title}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-white/70 transition-colors hover:border-accent/30 hover:text-white"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.24}>
          <div className="mt-6 liquid-glass-border rounded-2xl bg-white/[0.02] p-8">
            <p className="font-jakarta text-xs font-bold uppercase tracking-[0.1em] text-white/50">
              Plus, specify
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {EXTRAS.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-accent/20 bg-accent/[0.06] px-3 py-1.5 text-xs text-accent"
                >
                  {item}
                </span>
              ))}
              <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-white/70">
                or any other custom requirement you throw at it
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
