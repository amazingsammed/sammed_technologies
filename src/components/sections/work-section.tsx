import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/button";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { apps, type AppItem } from "@/content/apps";

const caseSlugs = [
  "waec-past-questions",
  "my-storekeeper",
  "wassce-2025",
];

export function WorkSection() {
  const caseStudies = caseSlugs
    .map((slug) => apps.find((app) => app.slug === slug))
    .filter((app): app is AppItem => Boolean(app));

  return (
    <section className="bg-white py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Selected work"
            title={
              <>
                Proof, not <span className="text-brand-600">promises.</span>
              </>
            }
            description="A few products we have designed, built and shipped. Each one is live on Google Play, used by real people, and still supported."
          />
          <ButtonLink
            href="/work"
            variant="outline"
            size="sm"
            className="w-fit shrink-0"
          >
            See all work
            <ArrowRight />
          </ButtonLink>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {caseStudies.map((app, index) => (
            <Reveal key={app.slug} delay={index * 70} className="h-full">
              <Link
                href={`/work#${app.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-ink/10 bg-white transition duration-300 hover:-translate-y-1 hover:border-brand-500/30 hover:shadow-lift"
              >
                <div className="relative h-64 overflow-hidden bg-gradient-to-br from-ink via-ink-800 to-brand-900">
                  <div className="pointer-events-none absolute inset-0 grid-lines opacity-40" />
                  <div className="absolute left-1/2 top-6 w-36 -translate-x-1/2 sm:w-40">
                    <div className="absolute -inset-6 rounded-full bg-brand-500/25 blur-2xl" />
                    <Image
                      src={app.screens[0]}
                      alt={`${app.name} screenshot`}
                      width={133}
                      height={296}
                      className="relative w-full rounded-[1.4rem] border-4 border-ink-950/70 shadow-2xl"
                    />
                  </div>
                  <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-medium text-ink shadow-sm backdrop-blur">
                    {app.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2 text-xs font-medium text-brand-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent-600" />
                    {app.downloads} downloads
                  </div>
                  <h3 className="mt-3 text-lg font-semibold text-ink">
                    {app.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/60">
                    {app.tagline}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-ink transition-colors group-hover:text-brand-700">
                    Read the story
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 flex items-center gap-3 text-sm text-ink/45">
          <ArrowUpRight className="h-4 w-4 text-brand-600" />
          More apps and client projects are on the{" "}
          <Link
            href="/apps"
            className="font-medium text-ink underline underline-offset-4 hover:text-brand-700"
          >
            apps page
          </Link>
          .
        </div>
      </Container>
    </section>
  );
}
