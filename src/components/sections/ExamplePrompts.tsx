import { ArrowRight } from "lucide-react";
import Reveal from "../Reveal";
import SectionHeading from "../SectionHeading";

const PROMPTS = [
  "I need 50,000 labeled images for a defect-detection model.",
  "I need an SQL database of realistic employees.",
  "I need voice recordings labeled by speaker emotion for an audio model.",
  "I need product information from European e-commerce websites.",
];

export default function ExamplePrompts() {
  return (
    <section className="border-t border-white/5 bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Just Describe It"
            heading="Ask for data like you'd ask a person."
            description="You don't need to know an API from a query string. Just say what you're after, the way you'd explain it to a colleague."
          />
        </Reveal>

        <div className="mx-auto mt-16 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2">
          {PROMPTS.map((prompt, i) => (
            <Reveal key={prompt} delay={i * 0.08}>
              <div className="liquid-glass-border group flex items-start justify-between gap-4 rounded-2xl bg-white/[0.02] p-6 text-left transition-colors duration-300 hover:bg-white/[0.035]">
                <p className="text-[15px] leading-relaxed text-white/80">
                  &ldquo;{prompt}&rdquo;
                </p>
                <ArrowRight
                  size={16}
                  className="mt-1 shrink-0 text-accent transition-transform duration-300 group-hover:translate-x-1"
                />
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3}>
          <p className="mt-8 text-center text-sm text-white/45">
            Four different requests. Four completely different kinds of data.
            Same one sentence to ask for it.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
