import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, Play } from "lucide-react";
import { AppCard } from "@/components/app-card";
import { ButtonLink } from "@/components/button";
import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { CtaSection } from "@/components/sections/cta-section";
import { apps } from "@/content/apps";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Apps",
  description:
    "Six Android apps built and published by Sammed Technologies on Google Play — education, business and productivity tools with 250,000+ downloads.",
  path: "/apps",
});

const stats = [
  { value: "250K+", label: "Lifetime downloads" },
  { value: "6", label: "Live on Google Play" },
  { value: "100K+", label: "Flagship installs" },
  { value: "3+", label: "Years shipping" },
];

const appJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Sammed Technologies apps on Google Play",
  itemListElement: apps.map((app, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "MobileApplication",
      name: app.name,
      description: app.description,
      operatingSystem: "Android",
      applicationCategory: app.category,
      downloadUrl: app.playStore,
      installUrl: app.playStore,
      image: `${site.url}${app.icon}`,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "GHS",
      },
      author: {
        "@type": "Organization",
        name: site.name,
      },
    },
  })),
};

export default function AppsPage() {
  return (
    <>
      <PageHero
        eyebrow="Apps on Google Play"
        title={
          <>
            Six products.{" "}
            <span className="text-accent">250,000+ downloads.</span>
          </>
        }
        description="We build our own apps, publish them, and support them after launch. They are the clearest proof of how we work — and a testing ground for ideas we bring to client projects."
      >
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4"
            >
              <p className="text-xl font-semibold text-white sm:text-2xl">
                {stat.value}
              </p>
              <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.1em] text-white/40">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </PageHero>

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">
                The catalogue
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                Built for real phones and real networks.
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink/55">
                Download figures are the bands shown on each Google Play
                listing. Every app is published by Sammed Technologies.
              </p>
            </div>
            <ButtonLink
              href={site.playStoreUrl}
              external
              variant="outline"
              size="sm"
              className="w-fit shrink-0"
            >
              <Play />
              Developer page
              <ArrowUpRight />
            </ButtonLink>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {apps.map((app, index) => (
              <Reveal key={app.slug} delay={index * 50} className="h-full">
                <AppCard app={app} />
              </Reveal>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-ink/10 bg-surface p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
            <div>
              <p className="text-sm font-semibold text-ink">
                Need an app of your own?
              </p>
              <p className="mt-1 text-sm text-ink/55">
                We handle product definition, design, build, Play Store release
                and updates.
              </p>
            </div>
            <ButtonLink href="/services/mobile-app-development" size="sm" className="mt-4 sm:mt-0">
              Mobile app development
              <ArrowRight />
            </ButtonLink>
          </div>
        </Container>
      </section>

      <CtaSection />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appJsonLd) }}
      />
    </>
  );
}
