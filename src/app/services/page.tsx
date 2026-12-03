import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";
import { ButtonLink } from "@/components/button";
import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { CtaSection } from "@/components/sections/cta-section";
import { ServiceIcon } from "@/components/service-icon";
import { services, serviceAccents } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "Services",
  description:
    "Custom software and web application development, mobile apps, desktop applications, business systems, 3D animation and IT and software support from Sammed Technologies in Kumasi, Ghana.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={
          <>
            From first sketch to a system people use{" "}
            <span className="text-accent">every day.</span>
          </>
        }
        description="One team for strategy, design, engineering and support. Choose the piece you need, or bring us the whole problem."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/contact" variant="accent">
            Start a project
            <ArrowRight />
          </ButtonLink>
          <ButtonLink href="/work" variant="outlineLight">
            See our work
          </ButtonLink>
        </div>
      </PageHero>

      <section className="bg-white py-20 sm:py-24">
        <Container>
          {services.map((service, index) => {
            const accent = serviceAccents[service.accent];

            return (
              <Reveal key={service.slug}>
                <article className="grid gap-8 border-t border-ink/10 py-12 first:border-t-0 first:pt-0 lg:grid-cols-12 lg:gap-10">
                  <div className="lg:col-span-1">
                    <span className="font-mono text-xs text-ink/30">
                      0{index + 1}
                    </span>
                    <span
                      className={cn(
                        "mt-4 grid h-12 w-12 place-items-center rounded-2xl ring-1",
                        accent.tile,
                        accent.ring,
                        accent.text,
                      )}
                    >
                      <ServiceIcon
                        name={service.icon}
                        className="h-6 w-6"
                      />
                    </span>
                  </div>

                  <div className="lg:col-span-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-600">
                      {service.eyebrow}
                    </p>
                    <h2 className="mt-2 text-2xl font-semibold text-ink sm:text-3xl">
                      {service.title}
                    </h2>
                    <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink/60">
                      {service.description}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {service.idealFor.map((item) => (
                        <span
                          key={item}
                          className="rounded-full bg-surface px-3 py-1 text-xs text-ink/55 ring-1 ring-ink/5"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-3">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/35">
                      What&apos;s included
                    </p>
                    <ul className="mt-4 space-y-2">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-ink/65"
                        >
                          <Check
                            className={cn(
                              "mt-0.5 h-4 w-4 shrink-0",
                              accent.text,
                            )}
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:col-span-3">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/35">
                      Tools & tech
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {service.stack.map((item) => (
                        <span
                          key={item}
                          className="rounded-full bg-surface px-3 py-1 text-xs text-ink/55"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                    <ButtonLink
                      href={`/services/${service.slug}`}
                      variant="outline"
                      size="sm"
                      className="mt-6"
                    >
                      Service details
                      <ArrowRight />
                    </ButtonLink>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </Container>
      </section>

      <CtaSection />
    </>
  );
}
