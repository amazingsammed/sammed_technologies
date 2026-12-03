import type { Metadata } from "next";
import {
  ArrowRight,
  Clock,
  MapPin,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";
import { ButtonLink } from "@/components/button";
import { Container } from "@/components/container";
import { FaqList } from "@/components/faq";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { ProcessSection } from "@/components/sections/process-section";
import { CtaSection } from "@/components/sections/cta-section";
import { ServiceCard } from "@/components/service-card";
import { services } from "@/content/services";
import { site, whatsappLink } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Software Developers in Kumasi, Ghana",
  description:
    "Software developers in Kumasi, Ghana. Sammed Technologies builds web apps, mobile apps, business systems and POS software from Pankrono, Kumasi, serving all of Ghana.",
  path: "/software-development-kumasi",
});

const faqs = [
  {
    question: "Where are you located in Kumasi?",
    answer:
      "Our office is on Daisy Street, Pankrono, Kumasi, in the Ashanti Region. We work Monday to Friday, 9:00–17:00 GMT. WhatsApp is usually the fastest way to reach us.",
  },
  {
    question: "Do you only work with businesses in Kumasi?",
    answer:
      "No. We are based in Kumasi and work with organisations across Ghana and remotely. Our apps are used by students, shops and professionals nationwide, and client projects are run with a mix of in-person meetings and remote reviews.",
  },
  {
    question: "Can we meet in person?",
    answer:
      "Yes. We are happy to meet at our Pankrono office or at your premises in Kumasi by appointment. Send a WhatsApp message or call ahead so we can set aside the time and prepare for the conversation.",
  },
  {
    question: "How much does a software project cost in Ghana?",
    answer:
      "It depends on scope: the number of users, the workflows, integrations and how much existing data has to move. We map the work first and give you a clear scope, timeline and price before any build starts, so there are no surprise invoices.",
  },
  {
    question: "How do I start a project with you?",
    answer:
      "Send us a message with the problem, who will use the system and any deadline you are working towards. We reply within one working day with questions or a short call, then follow up with a scope and quote.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Software development in Kumasi",
      serviceType: "Software development",
      description:
        "Custom software, web applications, mobile apps, business systems and POS software built by Sammed Technologies in Kumasi, Ghana.",
      url: `${site.url}/software-development-kumasi`,
      provider: { "@id": `${site.url}/#organization` },
      areaServed: [
        { "@type": "City", name: "Kumasi" },
        { "@type": "Country", name: "Ghana" },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        {
          "@type": "ListItem",
          position: 2,
          name: "Software development in Kumasi",
          item: `${site.url}/software-development-kumasi`,
        },
      ],
    },
  ],
};

export default function KumasiPage() {
  return (
    <>
      <PageHero
        eyebrow="Kumasi, Ashanti Region"
        title={
          <>
            Software developers in{" "}
            <span className="text-accent">Kumasi, Ghana.</span>
          </>
        }
        description="We are a software development company based in Pankrono, Kumasi. We build web platforms, mobile apps, business systems and POS software for organisations in Kumasi and across Ghana."
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Software development in Kumasi" },
        ]}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink
            href={whatsappLink(
              "Hi Sammed Technologies, I'd like to discuss a project in Kumasi.",
            )}
            external
            variant="accent"
          >
            <MessageCircle />
            Chat on WhatsApp
          </ButtonLink>
          <ButtonLink href="/services" variant="outlineLight">
            See our services
            <ArrowRight />
          </ButtonLink>
        </div>
      </PageHero>

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Local team"
                title="Built in Pankrono. Working across Kumasi."
                description="Being in Kumasi means we can sit with your team, see the process on the shop floor or in the school office, and test on the devices and networks your staff actually use."
              />
              <div className="mt-5 space-y-4 text-sm leading-relaxed text-ink/60">
                <p>
                  Sammed Technologies has been building software from Kumasi
                  since 2023. Our own Android apps have passed 250,000 downloads,
                  and we bring the same long-term approach to client projects:
                  understand the work, design the simplest useful system, then
                  build and support it properly.
                </p>
                <p>
                  We work with shops, schools, distributors and service
                  businesses across the Ashanti Region and the rest of Ghana.
                  Whether you need a website, a custom internal tool, a mobile app
                  or a full point-of-sale system, the first step is a
                  conversation about the problem — not a sales pitch.
                </p>
              </div>

              <ul className="mt-6 space-y-3">
                {[
                  "Registered software company in Ghana, based in Kumasi",
                  "In-person meetings in Kumasi and remote work nationwide",
                  "Support after launch, not just delivery",
                ].map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm text-ink/70"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600" />
                    {point}
                  </li>
                ))}
              </ul>

              <ButtonLink href="/contact" className="mt-8">
                Start a conversation
                <ArrowRight />
              </ButtonLink>
            </div>

            <aside className="rounded-3xl border border-ink/10 bg-surface p-6 sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-600">
                Visit or call
              </p>
              <h2 className="mt-2 text-lg font-semibold text-ink">
                Sammed Technologies, Kumasi
              </h2>

              <dl className="mt-5 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink/35">
                      Address
                    </dt>
                    <dd className="mt-1 text-ink/65">{site.address}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink/35">
                      Hours
                    </dt>
                    <dd className="mt-1 text-ink/65">{site.hours}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink/35">
                      Phone / WhatsApp
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={site.phoneHref}
                        className="text-ink/65 transition hover:text-ink"
                      >
                        {site.phone}
                      </a>
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink/35">
                      Email
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={`mailto:${site.email}`}
                        className="break-all text-ink/65 transition hover:text-ink"
                      >
                        {site.email}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>

              <ButtonLink
                href={whatsappLink(
                  "Hi Sammed Technologies, I'd like to visit your Kumasi office.",
                )}
                external
                variant="outline"
                size="sm"
                className="mt-6 w-full"
              >
                <MessageCircle />
                Arrange a visit
              </ButtonLink>
            </aside>
          </div>
        </Container>
      </section>

      <section className="bg-white pb-20 sm:pb-24">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="What we build"
              title="Software for Kumasi organisations."
              description="One team for web, mobile, desktop, business systems, 3D and support. Pick the piece you need, or bring us the whole problem."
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
            {services.map((service, index) => (
              <Reveal key={service.slug} delay={index * 50} className="h-full">
                <ServiceCard service={service} index={index} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <ProcessSection />

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <SectionHeading
              eyebrow="FAQ"
              title="Working with a Kumasi software team."
              description="Practical answers about location, meetings and starting a project with us."
            />
            <FaqList items={faqs} />
          </div>
        </Container>
      </section>

      <CtaSection />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
