import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { AppIcon } from "@/components/app-icon";
import { AppScreenshot } from "@/components/app-screenshot";
import { Badge } from "@/components/badge";
import { ButtonLink } from "@/components/button";
import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";
import { CtaSection } from "@/components/sections/cta-section";
import { apps } from "@/content/apps";
import { caseStudies } from "@/content/work";
import { pageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "Our work",
  description:
    "Case studies from Sammed Technologies: WAEC Past Questions, My Storekeeper and Past Question WASSCE 2025 — designed, built and shipped from Kumasi.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Our work"
        title={
          <>
            Products we designed, built and{" "}
            <span className="text-accent">still support.</span>
          </>
        }
        description="A closer look at three apps from our Google Play catalogue — the problem, what we built, and what happened after launch."
      />

      <section className="bg-white py-20 sm:py-24">
        <Container>
          {caseStudies.map((study, index) => {
            const app = apps.find((item) => item.slug === study.appSlug);
            if (!app) return null;

            return (
              <article
                key={study.slug}
                id={study.slug}
                className="scroll-mt-28 border-t border-ink/10 py-16 first:border-t-0 first:pt-0"
              >
                <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
                  <div
                    className={cn(
                      "relative pb-8 lg:pb-0",
                      index % 2 === 1 && "lg:order-2",
                    )}
                  >
                    <AppScreenshot
                      src={app.screens[0]}
                      alt={`${app.name} screenshot`}
                      className="shadow-card"
                    />
                    {app.screens[1] ? (
                      <div className="absolute -bottom-2 -right-4 hidden w-48 overflow-hidden rounded-2xl border-4 border-white shadow-lift sm:block lg:-bottom-8 lg:w-56">
                        <AppScreenshot
                          src={app.screens[1]}
                          alt={`${app.name} screenshot detail`}
                        />
                      </div>
                    ) : null}
                    <div className="absolute -left-4 -top-4 rounded-2xl bg-white p-2 shadow-card">
                      <AppIcon
                        src={app.icon}
                        alt={`${app.name} icon`}
                        className="h-14 w-14"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <Badge tone="brand">{app.category}</Badge>
                      <span className="text-xs text-ink/40">
                        {app.downloads} downloads
                      </span>
                    </div>

                    <h2 className="mt-4 text-2xl font-semibold leading-tight tracking-tight text-ink sm:text-3xl">
                      {study.headline}
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-ink/60">
                      {app.description}
                    </p>

                    <dl className="mt-6 space-y-4">
                      <div>
                        <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/35">
                          The challenge
                        </dt>
                        <dd className="mt-1 text-sm leading-relaxed text-ink/65">
                          {study.challenge}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/35">
                          What we built
                        </dt>
                        <dd className="mt-1 text-sm leading-relaxed text-ink/65">
                          {study.built}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/35">
                          Result
                        </dt>
                        <dd className="mt-1 text-sm leading-relaxed text-ink/65">
                          {study.result}
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {study.focus.map((item) => (
                        <span
                          key={item}
                          className="rounded-full bg-surface px-3 py-1 text-xs text-ink/55 ring-1 ring-ink/5"
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-wrap gap-3">
                      <ButtonLink
                        href={app.playStore}
                        external
                        size="sm"
                      >
                        View on Google Play
                        <ArrowUpRight />
                      </ButtonLink>
                      <ButtonLink
                        href="/contact"
                        variant="outline"
                        size="sm"
                      >
                        Build something similar
                      </ButtonLink>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </Container>
      </section>

      <CtaSection />
    </>
  );
}
