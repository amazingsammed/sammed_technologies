import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowRight,
  Check,
  Handshake,
  LifeBuoy,
  MapPin,
  Smartphone,
  Target,
} from "lucide-react";
import { ButtonLink } from "@/components/button";
import { Container } from "@/components/container";
import { LinkedinIcon } from "@/components/linkedin-icon";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { ProcessSection } from "@/components/sections/process-section";
import { CtaSection } from "@/components/sections/cta-section";
import { apps } from "@/content/apps";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "Sammed Technologies is a registered software company in Pankrono, Kumasi, Ghana. Founded in 2023, we build web platforms, mobile apps, desktop tools and business systems, and service Excel, TallyPrime, Manager.io, Infor SunSystems and QuickBooks.",
  path: "/about",
});

const values = [
  {
    icon: Target,
    title: "Ship real things",
    description:
      "We would rather launch a small, working product than present a beautiful prototype that never ships.",
  },
  {
    icon: Smartphone,
    title: "Build for the network you have",
    description:
      "Offline-first, lightweight and tested on the devices your users actually carry — not just a fast office connection.",
  },
  {
    icon: LifeBuoy,
    title: "Stay after launch",
    description:
      "Support, fixes and improvements are part of the work, not an afterthought once the invoice is paid.",
  },
  {
    icon: Handshake,
    title: "Own the outcome",
    description:
      "We treat your deadlines, users and reputation as if they were ours. If something is not right, we fix it.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Sammed"
        title={
          <>
            Built in Kumasi. Working across{" "}
            <span className="text-accent">Ghana and beyond.</span>
          </>
        }
        description="Sammed Technologies is a registered software company in Ghana, helping organisations turn messy processes and good ideas into software that people actually use."
      >
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { value: "2023", label: "Founded" },
            { value: "6", label: "Apps on Google Play" },
            { value: "250K+", label: "App downloads" },
            { value: String(services.length), label: "Service areas" },
          ].map((stat) => (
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
          <div className="grid gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-20">
            <div>
              <SectionHeading
                eyebrow="Our story"
                title="A small studio with a long memory."
                description="Sammed Technologies is a registered software company that began in 2023 in Pankrono, Kumasi, with a laptop, a few ideas and a stubborn belief that Ghanaian organisations deserve software built for how they actually work."
              />
              <div className="mt-6 space-y-4 text-base leading-relaxed text-ink/65">
                <p>
                  Since then we have shipped web platforms, business systems,
                  mobile apps and desktop tools — including {apps.length} titles
                  on Google Play with more than 250,000 downloads. Some of our
                  products help students prepare for exams; others help shop
                  owners keep track of stock, sales and credit.
                </p>
                <p>
                  We are deliberately small. The person who scopes your project
                  is close to the person who builds it, which means fewer
                  hand-offs, faster decisions and a team that remembers why a
                  feature exists.
                </p>
                <p>
                  Our work spans education, retail, services and operations.
                  Some clients need a website that finally loads quickly; others
                  need a system that replaces three notebooks and a WhatsApp
                  group. The approach is the same: understand the work, design
                  the simplest useful thing, then build it properly.
                </p>
              </div>

              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {[
                  "In-house design and engineering",
                  "Offline-first mobile experience",
                  "Play Store publishing and updates",
                  "Support after launch",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-xl border border-ink/10 bg-white px-4 py-3 text-sm text-ink/70"
                  >
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <aside className="lg:sticky lg:top-28 lg:self-start">
              <div className="rounded-3xl border border-ink/10 bg-surface p-6 sm:p-7">
                <h2 className="text-lg font-semibold text-ink">At a glance</h2>
                <dl className="mt-5 space-y-4 text-sm">
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/35">
                      Founded
                    </dt>
                    <dd className="mt-1 text-ink/65">{site.founded}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/35">
                      Registration
                    </dt>
                    <dd className="mt-1 text-ink/65">
                      Registered software company in Ghana
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/35">
                      Location
                    </dt>
                    <dd className="mt-1 flex items-start gap-2 text-ink/65">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                      {site.address}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/35">
                      Focus
                    </dt>
                    <dd className="mt-1 text-ink/65">
                      {services
                        .map((service) => service.shortTitle)
                        .join(" · ")}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/35">
                      On Google Play
                    </dt>
                    <dd className="mt-1 text-ink/65">
                      {apps.length} live apps · 250K+ downloads
                    </dd>
                  </div>
                </dl>
                <ButtonLink href="/contact" className="mt-6 w-full">
                  Work with us
                  <ArrowRight />
                </ButtonLink>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <section className="bg-surface py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="What we believe"
            title="Four rules we keep coming back to."
            description="They shape how we scope work, what we build and how long we stay involved."
            align="center"
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Reveal key={value.title} delay={index * 60} className="h-full">
                  <div className="flex h-full flex-col rounded-2xl border border-ink/10 bg-white p-6">
                    <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-50 text-brand-700">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-5 text-base font-semibold text-ink">
                      {value.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink/60">
                      {value.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="grid items-center gap-10 rounded-[2rem] border border-ink/10 bg-white p-6 shadow-card sm:p-10 lg:grid-cols-[0.55fr_1fr] lg:gap-14">
            <div className="relative mx-auto w-full max-w-xs">
              <div className="relative aspect-square overflow-hidden rounded-[2rem] border border-ink/10 bg-ink shadow-lift">
                <Image
                  src="/founder-sammed-twumasi.jpg"
                  alt="Sammed Twumasi, founder of Sammed Technologies"
                  width={200}
                  height={200}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 rounded-2xl bg-accent px-4 py-2 text-xs font-semibold text-ink shadow-lg">
                Founder
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">
                The person behind it
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                Sammed Twumasi
              </h2>
              <p className="mt-1 text-sm font-medium text-ink/45">
                Founder & Full-stack Developer
              </p>
              <p className="mt-4 text-base leading-relaxed text-ink/65">
                Sammed founded the studio in 2023 and leads product and
                engineering across web, mobile and business systems. He still
                works on the details — database design, interface decisions and
                the support emails that come after launch.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-ink/55">
                If you work with Sammed Technologies, you will speak to the
                people building the product. That is deliberate.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <ButtonLink
                  href={site.playStoreUrl}
                  external
                  variant="outline"
                  size="sm"
                >
                  See the apps
                  <ArrowRight />
                </ButtonLink>
                <ButtonLink
                  href={site.founderLinkedin}
                  external
                  variant="outline"
                  size="sm"
                >
                  <LinkedinIcon />
                  Connect on LinkedIn
                </ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white pb-20">
        <Container>
          <div className="rounded-[2rem] border border-ink/10 bg-ink px-6 py-10 sm:px-10">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Our promise
            </p>
            <p className="mt-3 max-w-3xl text-xl font-medium leading-snug text-white sm:text-2xl">
              We will not sell you software you do not need. We will tell you
              what is worth building, what can wait, and what will actually
              move your business forward.
            </p>
          </div>
        </Container>
      </section>

      <ProcessSection />
      <CtaSection />
    </>
  );
}
