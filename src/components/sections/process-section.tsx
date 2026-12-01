import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/button";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

const steps = [
  {
    title: "Discover",
    description:
      "We listen first. A short call to understand your users, constraints and what a successful outcome actually looks like.",
    deliverable: "Scope and success criteria",
  },
  {
    title: "Design",
    description:
      "We map the flow and design the key screens before writing production code, so you can see the product before it is built.",
    deliverable: "Flows and interface direction",
  },
  {
    title: "Build",
    description:
      "We build in short cycles, share progress, and test on real devices and slow networks — not just on a fast office connection.",
    deliverable: "Working software you can review",
  },
  {
    title: "Launch & support",
    description:
      "We deploy, publish, monitor and stay on for fixes, updates and new features. The launch is the start, not the finish line.",
    deliverable: "Release and support plan",
  },
];

export function ProcessSection() {
  return (
    <section className="bg-surface py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="How we work"
              title="A clear process, from first call to launch."
              description="No mystery, no disappearing acts. You always know what we are building, why it matters and what happens next."
            />
            <ButtonLink href="/contact" size="sm" className="mt-6">
              Start with a call
              <ArrowRight />
            </ButtonLink>
          </div>

          <ol className="relative space-y-9 border-l border-ink/10 pl-8">
            {steps.map((step, index) => (
              <Reveal key={step.title} delay={index * 60}>
                <li className="relative">
                  <span className="absolute -left-[3.15rem] grid h-9 w-9 place-items-center rounded-full border border-ink/10 bg-white text-xs font-semibold text-brand-700 shadow-sm">
                    {index + 1}
                  </span>
                  <h3 className="text-lg font-semibold text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/60">
                    {step.description}
                  </p>
                  <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.14em] text-ink/35">
                    {step.deliverable}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
