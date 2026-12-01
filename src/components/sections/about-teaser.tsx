import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { Badge } from "@/components/badge";
import { ButtonLink } from "@/components/button";
import { Container } from "@/components/container";
import { Logo } from "@/components/logo";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

const points = [
  "We design and build in-house — no hand-offs between agencies.",
  "We build for the devices and networks your users actually have.",
  "We stay after launch for fixes, updates and new features.",
];

export function AboutTeaser() {
  return (
    <section className="bg-white py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="relative aspect-square overflow-hidden rounded-[2.5rem] bg-ink p-6 shadow-lift sm:p-8">
                <div className="pointer-events-none absolute inset-0 grid-lines opacity-60" />
                <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-600/25 blur-[90px]" />

                <div className="relative flex items-center justify-between">
                  <Logo light />
                  <Badge tone="dark">Since 2023</Badge>
                </div>

                <div className="absolute inset-0 grid place-items-center">
                  <div className="relative grid place-items-center">
                    <div className="absolute h-60 w-60 rounded-full border border-white/10" />
                    <div className="absolute h-[19rem] w-[19rem] rounded-full border border-white/5" />
                    <div className="grid h-36 w-36 place-items-center rounded-[2.25rem] bg-white p-4 shadow-2xl">
                      <Image
                        src="/wolf-mark.png"
                        alt="Sammed Technologies logo"
                        width={96}
                        height={96}
                        className="h-24 w-24 object-contain"
                      />
                    </div>
                  </div>
                </div>

                <div className="absolute inset-x-6 bottom-6 flex flex-wrap gap-2 sm:inset-x-8 sm:bottom-8">
                  <span className="rounded-full bg-white/10 px-3 py-1.5 text-xs text-white/70 backdrop-blur">
                    Kumasi, Ghana
                  </span>
                  <span className="rounded-full bg-white/10 px-3 py-1.5 text-xs text-white/70 backdrop-blur">
                    Full-stack
                  </span>
                  <span className="rounded-full bg-accent px-3 py-1.5 text-xs font-medium text-ink">
                    Play Store
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          <div>
            <SectionHeading
              eyebrow="About Sammed"
              title={
                <>
                  A small studio with a{" "}
                  <span className="text-brand-600">long memory.</span>
                </>
              }
              description="Sammed Technologies is a registered software company in Ghana. We started in Kumasi in 2023 with a simple goal: build software that is useful, dependable and priced for the businesses around us — not just for companies with big budgets."
            />
            <p className="mt-5 text-sm leading-relaxed text-ink/60">
              Today we work across web platforms, mobile apps, desktop tools,
              business systems and visual production. We also service business
              software including Excel, TallyPrime, Manager.io, Infor SunSystems
              and QuickBooks. Our own apps are used by students, shop owners and
              professionals across Ghana, and we bring the same long-term
              thinking to every client project.
            </p>

            <ul className="mt-6 space-y-3">
              {points.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-sm text-ink/70"
                >
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>

            <ButtonLink
              href="/about"
              variant="outline"
              size="sm"
              className="mt-8"
            >
              More about us
              <ArrowRight />
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
