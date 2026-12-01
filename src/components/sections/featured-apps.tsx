import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { AppIcon } from "@/components/app-icon";
import { Badge } from "@/components/badge";
import { ButtonLink } from "@/components/button";
import { Container } from "@/components/container";
import { PhoneFrame } from "@/components/phone-frame";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { apps } from "@/content/apps";
import { site } from "@/content/site";

export function FeaturedAppsSection() {
  const featured = apps.find((app) => app.slug === "waec-past-questions");
  const rest = apps.filter((app) => app.slug !== featured?.slug);

  if (!featured) return null;

  return (
    <section className="relative overflow-hidden bg-ink py-20 text-white sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-60" />
      <div className="pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-brand-600/20 blur-[120px]" />

      <Container className="relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            tone="dark"
            eyebrow="Apps on Google Play"
            title={
              <>
                Built here.{" "}
                <span className="text-accent">Live on Google Play.</span>
              </>
            }
            description="We don't only build for clients. We ship our own products, support them after launch, and learn from real users — 250,000+ downloads and counting."
          />
          <ButtonLink
            href="/apps"
            variant="outlineLight"
            size="sm"
            className="w-fit shrink-0"
          >
            View all apps
            <ArrowRight />
          </ButtonLink>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="flex h-full flex-col rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <AppIcon
                  src={featured.icon}
                  alt={`${featured.name} icon`}
                  className="h-16 w-16"
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge tone="accent">Featured app</Badge>
                    <span className="text-xs text-white/40">
                      {featured.category}
                    </span>
                  </div>
                  <h3 className="mt-3 text-2xl font-semibold">
                    {featured.name}
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-white/55">
                    {featured.description}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid gap-6 sm:grid-cols-[0.8fr_1.2fr] sm:items-center">
                <div className="mx-auto w-full max-w-[200px]">
                  <PhoneFrame
                    src={featured.screens[0]}
                    alt={`${featured.name} screenshot`}
                    priority
                  />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/40">
                    What&apos;s inside
                  </p>
                  <ul className="mt-3 grid gap-2">
                    {featured.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2 text-sm text-white/65"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 grid grid-cols-3 gap-2 border-t border-white/10 pt-5">
                    <div>
                      <p className="text-lg font-semibold">100K+</p>
                      <p className="text-[11px] text-white/40">downloads</p>
                    </div>
                    <div>
                      <p className="text-lg font-semibold">386</p>
                      <p className="text-[11px] text-white/40">reviews</p>
                    </div>
                    <div>
                      <p className="text-lg font-semibold">Offline</p>
                      <p className="text-[11px] text-white/40">study mode</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <p className="text-xs text-white/40">
                  Free to download on Google Play.
                </p>
                <ButtonLink
                  href={featured.playStore}
                  external
                  variant="accent"
                  size="sm"
                >
                  Open in Play Store
                  <ArrowUpRight />
                </ButtonLink>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-5">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {rest.map((app, index) => (
                <Reveal key={app.slug} delay={index * 50}>
                  <a
                    href={app.playStore}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-white/25 hover:bg-white/[0.06]"
                  >
                    <AppIcon
                      src={app.icon}
                      alt={`${app.name} icon`}
                      className="h-12 w-12"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-white">
                        {app.name}
                      </p>
                      <p className="mt-0.5 text-xs text-white/40">
                        {app.category} · {app.downloads} downloads
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-white/25 transition group-hover:text-accent" />
                  </a>
                </Reveal>
              ))}
            </div>
            <div className="mt-4 rounded-2xl bg-accent p-5 text-ink">
              <p className="text-2xl font-semibold tracking-tight">250K+</p>
              <p className="mt-1 text-xs font-medium text-ink/60">
                lifetime downloads across our apps
              </p>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-white/45">
              All apps published under Sammed Technologies.{" "}
              <a
                href={site.playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 underline underline-offset-4 hover:text-white"
              >
                See the developer page
              </a>
              .
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
