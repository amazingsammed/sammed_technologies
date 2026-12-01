import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/badge";
import { ButtonLink } from "@/components/button";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { services } from "@/content/services";

export function ServicesSection() {
  return (
    <section className="bg-white py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="What we do"
            title={
              <>
                One team for the{" "}
                <span className="text-brand-600">whole build.</span>
              </>
            }
            description="Strategy, design, engineering and support under one roof — so nothing gets lost between agencies, freelancers and hand-offs."
          />
          <ButtonLink
            href="/services"
            variant="outline"
            size="sm"
            className="w-fit shrink-0"
          >
            All services
            <ArrowRight />
          </ButtonLink>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Reveal
              key={service.slug}
              delay={index * 60}
              className="h-full"
            >
              <ServiceCard service={service} index={index} />
            </Reveal>
          ))}

          <Reveal
            delay={300}
            className="sm:col-span-2 lg:col-span-3"
          >
            <div className="relative overflow-hidden rounded-3xl bg-ink p-7 text-white sm:p-8">
              <div className="pointer-events-none absolute inset-0 grid-lines opacity-60" />
              <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-brand-500/30 blur-3xl" />
              <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div className="max-w-2xl">
                  <Badge tone="dark">Not sure where to start?</Badge>
                  <h3 className="mt-4 text-xl font-semibold leading-snug sm:text-2xl">
                    Tell us the problem. We&apos;ll help you scope it.
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/55">
                    A short call to understand your users, constraints and the
                    fastest useful version of your idea.
                  </p>
                </div>
                <ButtonLink
                  href="/contact"
                  variant="accent"
                  size="sm"
                  className="w-fit shrink-0"
                >
                  Book a call
                  <ArrowRight />
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
