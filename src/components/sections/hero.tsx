import { ArrowRight, ArrowUpRight, Check, Download, Play } from "lucide-react";
import { AppIcon } from "@/components/app-icon";
import { Badge } from "@/components/badge";
import { ButtonLink } from "@/components/button";
import { Container } from "@/components/container";
import { apps } from "@/content/apps";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink pb-24 pt-32 sm:pt-36 lg:pb-32 lg:pt-40">
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-70" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[34rem] w-[52rem] -translate-x-1/2 rounded-full bg-brand-600/25 blur-[140px]" />
      <div className="pointer-events-none absolute -right-32 top-1/3 h-80 w-80 rounded-full bg-accent/10 blur-[100px]" />

      <Container className="relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div>
            <Badge tone="dark" dot>
              Software made in Ghana · Since {site.founded}
            </Badge>

            <h1 className="mt-6 max-w-[15ch] text-[2.6rem] font-semibold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-[4.25rem]">
              Software development in Ghana.{" "}
              <span className="mt-1 block text-accent">
                Built for how you work.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/60 sm:text-lg">
              Sammed Technologies is a software development company in Ghana,
              building web platforms, mobile apps, desktop tools and business
              systems — with six apps live on Google Play and 250,000+
              downloads.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact" size="lg">
                Start a project
                <ArrowRight />
              </ButtonLink>
              <ButtonLink
                href={site.playStoreUrl}
                external
                variant="outlineLight"
                size="lg"
              >
                <Play />
                See our apps
              </ButtonLink>
            </div>

            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/50">
              {[
                "Web & software",
                "Mobile apps",
                "Desktop apps",
                "Business systems",
                "3D & design",
              ].map((item) => (
                <li key={item} className="inline-flex items-center gap-2">
                  <Check className="h-4 w-4 text-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <HeroVisual />
        </div>
      </Container>
    </section>
  );
}

function HeroVisual() {
  const waec = apps.find((app) => app.slug === "waec-past-questions");

  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none">
      <div className="absolute -inset-6 rounded-[3rem] bg-brand-500/15 blur-2xl" />

      <div className="relative rounded-[2rem] border border-white/10 bg-white/[0.04] p-5 shadow-glow backdrop-blur-xl sm:p-6">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 text-xs font-medium text-white/60">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-pulse-dot rounded-full bg-accent" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Live on Google Play
          </span>
          <span className="text-xs text-white/45">{apps.length} apps</span>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-3">
          {apps.map((app) => (
            <a
              key={app.slug}
              href={app.playStore}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-white/10 bg-white/[0.03] p-3 transition hover:border-white/25 hover:bg-white/[0.07]"
            >
              <AppIcon
                src={app.icon}
                alt={`${app.name} icon`}
                className="h-11 w-11 rounded-xl"
              />
              <p className="mt-3 truncate text-[11px] font-medium text-white/60 group-hover:text-white">
                {app.shortName}
              </p>
              <p className="text-[10px] text-white/35">{app.downloads}</p>
            </a>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-accent p-4 text-ink">
            <p className="text-2xl font-semibold tracking-tight">250K+</p>
            <p className="text-xs font-medium text-ink/60">app downloads</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <p className="text-2xl font-semibold tracking-tight text-white">
              100K+
            </p>
            <p className="text-xs font-medium text-white/40">on WAEC app</p>
          </div>
        </div>

        {waec ? (
          <a
            href={waec.playStore}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-4 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-3 transition hover:border-white/25"
          >
            <AppIcon src={waec.icon} alt="" className="h-10 w-10 rounded-xl" />
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-white">
                WAEC Past Questions
              </p>
              <p className="mt-0.5 flex items-center gap-1 text-[10px] text-white/40">
                <Download className="h-3 w-3 text-accent" />
                100K+ downloads
              </p>
            </div>
            <ArrowUpRight className="ml-auto h-4 w-4 text-white/30 transition group-hover:text-accent" />
          </a>
        ) : null}
      </div>

      <div className="absolute -bottom-5 -left-4 hidden items-center gap-2 rounded-2xl border border-white/10 bg-ink-800/90 px-4 py-3 shadow-xl backdrop-blur sm:flex">
        <span className="grid h-8 w-8 place-items-center rounded-full bg-accent/15 text-accent">
          <Check className="h-4 w-4" />
        </span>
        <div>
          <p className="text-xs font-semibold text-white">Full-stack team</p>
          <p className="text-[10px] text-white/40">Design, build, launch</p>
        </div>
      </div>
    </div>
  );
}
