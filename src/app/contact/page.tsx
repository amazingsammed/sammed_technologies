import type { Metadata } from "next";
import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";
import { site, whatsappLink } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Start a project with Sammed Technologies in Kumasi. Reach us on WhatsApp, email or phone — we reply within one working day.",
  path: "/contact",
});

const channels = [
  {
    icon: MessageCircle,
    title: "WhatsApp",
    value: site.phone,
    note: "Fastest way to reach us",
    href: whatsappLink(
      "Hi Sammed Technologies, I'd like to discuss a project.",
    ),
    external: true,
  },
  {
    icon: Mail,
    title: "Email",
    value: site.email,
    note: "For briefs and documents",
    href: `mailto:${site.email}`,
    external: false,
  },
  {
    icon: Phone,
    title: "Phone",
    value: site.phone,
    note: "Monday to Friday, 9–17 GMT",
    href: site.phoneHref,
    external: false,
  },
];

const nextSteps = [
  "You send a message with the problem, the users and any deadline.",
  "We reply within one working day with questions or a short call.",
  "You get a clear scope, timeline and price before any work starts.",
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Let&apos;s talk about what you&apos;re{" "}
            <span className="text-accent">building.</span>
          </>
        }
        description="Tell us what is not working, what you wish existed, or what you need to launch. We will tell you honestly whether we can help."
      />

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-ink">
                Reach us directly
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink/55">
                Prefer to skip the form? WhatsApp is usually the quickest way to
                get a reply.
              </p>

              <div className="mt-6 divide-y divide-ink/10 overflow-hidden rounded-2xl border border-ink/10 bg-white">
                {channels.map((channel) => {
                  const Icon = channel.icon;
                  return (
                    <a
                      key={channel.title}
                      href={channel.href}
                      target={channel.external ? "_blank" : undefined}
                      rel={
                        channel.external ? "noopener noreferrer" : undefined
                      }
                      className="group flex items-start gap-4 p-5 transition hover:bg-surface"
                    >
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold text-ink">
                          {channel.title}
                        </span>
                        <span className="mt-0.5 block truncate text-sm text-ink/60">
                          {channel.value}
                        </span>
                        <span className="mt-1 block text-xs text-ink/40">
                          {channel.note}
                        </span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-ink/25 transition group-hover:text-brand-700" />
                    </a>
                  );
                })}
              </div>

              <div className="mt-5 rounded-2xl border border-ink/10 bg-surface p-5">
                <div className="flex items-start gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white text-brand-700 ring-1 ring-ink/5">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink">Office</p>
                    <p className="mt-1 text-sm text-ink/60">{site.address}</p>
                    <a
                      href="https://www.google.com/maps/search/?api=1&query=Pankrono+Kumasi+Ghana"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-brand-700 hover:text-brand-800"
                    >
                      Open in Maps
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>
                </div>
                <div className="mt-4 flex items-start gap-3 border-t border-ink/5 pt-4">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white text-brand-700 ring-1 ring-ink/5">
                    <Clock className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink">Hours</p>
                    <p className="mt-1 text-sm text-ink/60">{site.hours}</p>
                    <p className="mt-1 text-xs text-ink/40">
                      Weekend messages are answered on the next working day.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <h3 className="text-sm font-semibold text-ink">
                  What happens next
                </h3>
                <ol className="mt-4 space-y-4">
                  {nextSteps.map((step, index) => (
                    <li key={step} className="flex items-start gap-3">
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ink text-[11px] font-semibold text-white">
                        {index + 1}
                      </span>
                      <p className="text-sm leading-relaxed text-ink/60">
                        {step}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-ink">
                Send a project brief
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink/55">
                Fill this in and we will prepare a message for WhatsApp or your
                email app. Nothing is submitted to a server from this page.
              </p>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
