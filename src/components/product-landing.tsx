import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
} from "lucide-react";
import { ButtonLink } from "@/components/button";
import { Container } from "@/components/container";
import { FaqList } from "@/components/faq";
import { PageHero } from "@/components/page-hero";
import { ProductPreview } from "@/components/product-preview";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import type { ProductItem } from "@/content/products";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

export function ProductLanding({ product }: { product: ProductItem }) {
  const isPos = product.slug === "mini-pos";

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: product.name,
        description: product.description,
        applicationCategory: product.category,
        applicationSubCategory: product.categoryLabel,
        operatingSystem: product.operatingSystem,
        url: product.url,
        featureList: product.modules.map((module) => module.name),
        publisher: { "@id": `${site.url}/#organization` },
        ...(product.offer
          ? {
              offers: {
                "@type": "AggregateOffer",
                lowPrice: product.offer.low,
                highPrice: product.offer.high,
                priceCurrency: product.offer.currency,
                offerCount: product.offer.count,
              },
            }
          : {}),
      },
      {
        "@type": "FAQPage",
        mainEntity: product.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: site.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Products",
            item: `${site.url}/products`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: product.name,
            item: `${site.url}${product.detailPath}`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <PageHero
        eyebrow={`Product · ${product.name}`}
        title={
          <>
            {product.heroTitleLead}{" "}
            <span className="text-accent">{product.heroTitleAccent}</span>
          </>
        }
        description={product.description}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: product.name },
        ]}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={product.url} external variant="accent" size="lg">
            Open {product.name}
            <ArrowUpRight />
          </ButtonLink>
          <ButtonLink
            href={product.docsUrl}
            external
            variant="outlineLight"
            size="lg"
          >
            <BookOpen />
            Documentation
          </ButtonLink>
        </div>
        <p className="mt-4 text-xs text-white/45">{product.pricingNote}</p>
      </PageHero>

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="What it does"
                title={product.overviewTitle}
                description={product.overviewDescription}
              />

              <ul className="mt-7 grid gap-4 sm:grid-cols-2">
                {product.highlights.map((highlight) => (
                  <li key={highlight.title} className="flex items-start gap-3">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-ink">
                        {highlight.title}
                      </span>
                      <span className="mt-1 block text-sm leading-relaxed text-ink/55">
                        {highlight.description}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink/35">
                  Built for
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {product.audience.map((item) => (
                    <li
                      key={item}
                      className="rounded-full bg-surface px-3 py-1.5 text-xs text-ink/55 ring-1 ring-ink/5"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <Reveal delay={80}>
              <ProductPreview product={product} />
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-surface py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Modules"
            title="Everything in one workspace."
            description="Open only the areas each person needs. Every module works from the same record, so a change in one place is a change everywhere it matters."
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {product.modules.map((module, index) => (
              <Reveal key={module.name} delay={index * 40} className="h-full">
                <div className="flex h-full flex-col rounded-2xl border border-ink/10 bg-white p-5">
                  <span className="font-mono text-[11px] text-ink/25">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-sm font-semibold text-ink">
                    {module.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink/55">
                    {module.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {product.plans ? (
        <section className="bg-white py-20 sm:py-24">
          <Container>
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <SectionHeading
                eyebrow="Pricing"
                title="Priced per user, in cedis."
                description="Every plan includes the full workspace: sales, purchases, inventory, accounting, people and reports. Prices are in Ghana cedis, per user, per month."
              />
              {product.pricingUrl ? (
                <ButtonLink
                  href={product.pricingUrl}
                  external
                  variant="outline"
                  size="sm"
                  className="w-fit shrink-0"
                >
                  See full pricing
                  <ArrowUpRight />
                </ButtonLink>
              ) : null}
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {product.plans.map((plan, index) => (
                <Reveal key={plan.name} delay={index * 60} className="h-full">
                  <div
                    className={cn(
                      "relative flex h-full flex-col rounded-3xl border bg-white p-6 sm:p-7",
                      plan.popular
                        ? "border-brand-500/30 shadow-card"
                        : "border-ink/10",
                    )}
                  >
                    {plan.popular ? (
                      <span className="absolute -top-3 left-6 rounded-full bg-brand-600 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white">
                        Most popular
                      </span>
                    ) : null}
                    <p className="text-sm font-semibold text-ink">{plan.name}</p>
                    <p className="mt-3 text-2xl font-semibold tracking-tight text-ink">
                      {plan.price}
                      <span className="text-xs font-normal text-ink/45">
                        {" "}
                        / user / month
                      </span>
                    </p>
                    <p className="mt-1 text-xs text-ink/45">
                      {plan.serviceCharge}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-ink/60">
                      {plan.description}
                    </p>
                    <ButtonLink
                      href={product.url}
                      external
                      variant={plan.popular ? "primary" : "outline"}
                      size="sm"
                      className="mt-6 w-full"
                    >
                      Get started
                      <ArrowUpRight />
                    </ButtonLink>
                  </div>
                </Reveal>
              ))}
            </div>

            <p className="mt-6 text-xs leading-relaxed text-ink/45">
              Service charges are shown separately from the monthly price. Plans
              are assigned by your business administrator. Mini POS is available
              to businesses operating in Ghana.
            </p>
          </Container>
        </section>
      ) : (
        <section className="bg-white py-20 sm:py-24">
          <Container>
            <div className="grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
              <div>
                <SectionHeading
                  eyebrow="Billing and access"
                  title="Billed per term, set up with your school."
                  description="School Manager is billed per term. Your school administrator creates the accounts, and every record stays scoped to your school — there is no public sign-up."
                />
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <ButtonLink href="/contact">Talk to us about your school</ButtonLink>
                  <ButtonLink href={product.url} external variant="outline">
                    Open School Manager
                    <ArrowUpRight />
                  </ButtonLink>
                </div>
              </div>

              {product.roles ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  {product.roles.map((role) => (
                    <div
                      key={role.name}
                      className="rounded-2xl border border-ink/10 bg-surface p-5"
                    >
                      <p className="text-sm font-semibold text-ink">
                        {role.name}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-ink/55">
                        {role.description}
                      </p>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          </Container>
        </section>
      )}

      <section className="bg-surface py-20 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <SectionHeading
              eyebrow="FAQ"
              title={`${product.name} questions.`}
              description="Short answers about accounts, records and how the system fits together. The documentation covers the rest."
            />
            <FaqList items={product.faqs} />
          </div>
        </Container>
      </section>

      <section className="bg-white pb-20 pt-4 sm:pb-24">
        <Container>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-ink px-6 py-12 sm:px-12 sm:py-16">
            <div className="pointer-events-none absolute inset-0 grid-lines opacity-60" />
            <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-brand-600/30 blur-[100px]" />
            <div className="pointer-events-none absolute -bottom-24 right-0 h-64 w-64 rounded-full bg-accent/10 blur-[90px]" />

            <div className="relative grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <h2 className="max-w-xl text-2xl font-semibold leading-tight tracking-tight text-white sm:text-3xl">
                  {isPos
                    ? "Ready to run the day from one workspace?"
                    : "Ready to open your school's workspace?"}
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/55">
                  {isPos
                    ? "Sell, buy, move stock and close the books from the same records. Open Mini POS and choose your store."
                    : "Keep admissions, fees and receipts in one clear record. Open School Manager with the account your school provides."}
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
                <ButtonLink href={product.url} external variant="accent">
                  Open {product.name}
                  <ArrowUpRight />
                </ButtonLink>
                <ButtonLink href="/contact" variant="outlineLight">
                  Talk to us
                  <ArrowRight />
                </ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
