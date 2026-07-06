import {
  Cpu,
  FlaskConical,
  BarChart3,
  Code2,
  GraduationCap,
  BookOpen,
  Rocket,
  Megaphone,
  Building2,
  Landmark,
  LineChart,
  Briefcase,
  type LucideIcon,
} from "lucide-react";
import Reveal from "../Reveal";
import SectionHeading from "../SectionHeading";

const AUDIENCE: { label: string; icon: LucideIcon }[] = [
  { label: "AI Engineers", icon: Cpu },
  { label: "ML Researchers", icon: FlaskConical },
  { label: "Data Scientists", icon: BarChart3 },
  { label: "Software Developers", icon: Code2 },
  { label: "Universities", icon: GraduationCap },
  { label: "Students", icon: BookOpen },
  { label: "Startups", icon: Rocket },
  { label: "Marketing Teams", icon: Megaphone },
  { label: "Enterprises", icon: Building2 },
  { label: "Government Organizations", icon: Landmark },
  { label: "Business Analysts", icon: LineChart },
  { label: "Consulting Companies", icon: Briefcase },
];

export default function Audience() {
  return (
    <section
      id="about"
      className="scroll-mt-24 border-t border-white/5 bg-background py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Built For"
            heading="Anyone who needs data."
            description="If getting the right dataset is standing between you and the actual work, Quarry is for you."
          />
        </Reveal>

        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {AUDIENCE.map(({ label, icon: Icon }, i) => (
            <Reveal key={label} delay={(i % 4) * 0.06}>
              <div className="liquid-glass-border flex h-full flex-col items-center gap-3 rounded-2xl bg-white/[0.02] p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.035]">
                <Icon size={20} className="text-accent" />
                <p className="text-sm text-white/75">{label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
