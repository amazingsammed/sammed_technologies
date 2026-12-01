import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/button";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { TechIcon } from "@/components/tech-icon";
import { technologies } from "@/content/technologies";

export function TechStackSection() {
  return (
    <section id="technologies" className="bg-surface py-20 sm:py-24">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Our toolkit"
            title={
              <>
                Frameworks we{" "}
                <span className="text-brand-600">work with.</span>
              </>
            }
            description="We match the stack to the job — from Flutter apps and Laravel APIs to Next.js sites, SQL Server databases and C# WinForms desktop tools."
          />
          <ButtonLink
            href="/services"
            variant="outline"
            size="sm"
            className="w-fit shrink-0"
          >
            Explore services
            <ArrowRight />
          </ButtonLink>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {technologies.map((technology, index) => (
            <Reveal
              key={technology.name}
              delay={index * 50}
              className="h-full"
            >
              <div className="flex h-full items-start gap-4 rounded-2xl border border-ink/10 bg-white p-6 transition duration-300 hover:-translate-y-0.5 hover:border-brand-500/25 hover:shadow-card">
                <span
                  className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl"
                  style={{
                    backgroundColor: `${technology.color}14`,
                    color: technology.color,
                  }}
                >
                  <TechIcon
                    name={technology.icon}
                    className="h-6 w-6"
                  />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-ink">
                    {technology.name}
                  </h3>
                  <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.12em] text-ink/40">
                    {technology.category}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink/60">
                    {technology.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
