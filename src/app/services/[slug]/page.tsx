import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { ButtonLink } from "@/components/button";
import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { CtaSection } from "@/components/sections/cta-section";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { ServiceIcon } from "@/components/service-icon";
import { services, serviceAccents } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    return { title: "Service not found" };
  }

  return pageMetadata({
    title: service.title,
    description: service.summary,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);

  if (!service) notFound();

  const accent = serviceAccents[service.accent];
  const otherServices = services
    .filter((item) => item.slug !== service.slug)
    .slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={service.eyebrow}
        title={service.title}
        description={service.summary}
        breadcrumb={[
          { label: "Services", href: "/services" },
          { label: service.shortTitle },
        ]}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/contact" variant="accent">
            Discuss this service
            <ArrowRight />
          </ButtonLink>
          <ButtonLink href="/work" variant="outlineLight">
            See related work
          </ButtonLink>
        </div>
      </PageHero>

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                The work
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink/65">
                {service.description}
              </p>

              <div className="mt-10">
                <h3 className="text-lg font-semibold text-ink">
                  What you get
                </h3>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 rounded-2xl border border-ink/10 bg-white p-4 text-sm text-ink/70"
                    >
                      <span
                        className={cn(
                          "mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full",
                          accent.soft,
                          accent.text,
                        )}
                      >
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10">
                <h3 className="text-lg font-semibold text-ink">
                  Outcomes we aim for
                </h3>
                <ul className="mt-4 space-y-3">
                  {service.outcomes.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-ink/65"
                    >
                      <span
                        className={cn(
                          "mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full",
                          accent.bar,
                        )}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="lg:sticky lg:top-28 lg:self-start">
              <div className="rounded-3xl border border-ink/10 bg-surface p-6 sm:p-7">
                <span
                  className={cn(
                    "grid h-12 w-12 place-items-center rounded-2xl ring-1",
                    accent.tile,
                    accent.ring,
                    accent.text,
                  )}
                >
                  <ServiceIcon name={service.icon} className="h-6 w-6" />
                </span>

                <h3 className="mt-5 text-lg font-semibold text-ink">
                  At a glance
                </h3>

                <dl className="mt-5 space-y-4 text-sm">
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/35">
                      Best for
                    </dt>
                    <dd className="mt-1 leading-relaxed text-ink/65">
                      {service.idealFor.join(" · ")}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/35">
                      Tools
                    </dt>
                    <dd className="mt-2 flex flex-wrap gap-2">
                      {service.stack.map((item) => (
                        <span
                          key={item}
                          className="rounded-full bg-white px-3 py-1 text-xs text-ink/55 ring-1 ring-ink/5"
                        >
                          {item}
                        </span>
                      ))}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/35">
                      Engagement
                    </dt>
                    <dd className="mt-1 leading-relaxed text-ink/65">
                      Fixed-scope project or an ongoing monthly retainer.
                    </dd>
                  </div>
                </dl>

                <ButtonLink href="/contact" className="mt-6 w-full">
                  Start a conversation
                  <ArrowRight />
                </ButtonLink>
                <p className="mt-3 text-center text-xs text-ink/40">
                  Replies within one working day.
                </p>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <Container>
          <div className="grid gap-5 md:grid-cols-3">
            {service.outcomes.map((outcome, index) => (
              <Reveal key={outcome} delay={index * 60}>
                <div className="h-full rounded-2xl border border-ink/10 bg-white p-6">
                  <span
                    className={cn(
                      "font-mono text-xs tracking-widest",
                      accent.text,
                    )}
                  >
                    0{index + 1}
                  </span>
                  <p className="mt-3 text-sm leading-relaxed text-ink/70">
                    {outcome}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="More services"
              title="Need more than one thing?"
              description="Most projects touch more than one discipline. We can join the pieces up."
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

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {otherServices.map((item, index) => (
              <Reveal key={item.slug} delay={index * 60} className="h-full">
                <ServiceCard service={item} index={index} />
              </Reveal>
            ))}
          </div>

          <p className="mt-8 text-sm text-ink/45">
            Not sure which service fits?{" "}
            <Link
              href="/contact"
              className="font-medium text-ink underline underline-offset-4 hover:text-brand-700"
            >
              Tell us the problem
            </Link>{" "}
            and we will help you scope it.
          </p>
        </Container>
      </section>

      <CtaSection />
    </>
  );
}
