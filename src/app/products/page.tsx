import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { ButtonLink } from "@/components/button";
import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { CtaSection } from "@/components/sections/cta-section";
import { products } from "@/content/products";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Products",
  description:
    "Mini POS and School Manager — software built and run by Sammed Technologies in Ghana. Point of sale, inventory and accounting, plus school management.",
  path: "/products",
});

const productsJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Sammed Technologies products",
  itemListElement: products.map((product, index) => ({
    "@type": "ListItem",
    position: index + 1,
    url: `${site.url}${product.detailPath}`,
    item: {
      "@type": "SoftwareApplication",
      name: product.name,
      description: product.description,
      applicationCategory: product.category,
      operatingSystem: product.operatingSystem,
      url: product.url,
      publisher: { "@id": `${site.url}/#organization` },
    },
  })),
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Products"
        title={
          <>
            Software we build,{" "}
            <span className="text-accent">run and support.</span>
          </>
        }
        description="We do not only build for clients. These are our own platforms — a point-of-sale and accounting workspace for retail, and a school management system for primary and secondary schools in Ghana."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Products" }]}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/contact" variant="accent">
            Talk to us
            <ArrowRight />
          </ButtonLink>
          <ButtonLink href="/apps" variant="outlineLight">
            Apps on Google Play
          </ButtonLink>
        </div>
      </PageHero>

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="grid gap-6 lg:grid-cols-2">
            {products.map((product, index) => (
              <Reveal key={product.slug} delay={index * 60} className="h-full">
                <article className="flex h-full flex-col rounded-[2rem] border border-ink/10 bg-white p-6 shadow-card sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-600">
                        {product.categoryLabel}
                      </p>
                      <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink">
                        {product.name}
                      </h2>
                    </div>
                    <span className="rounded-full bg-surface px-3 py-1 text-[11px] text-ink/45 ring-1 ring-ink/5">
                      {product.modules.length} modules
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-ink/60">
                    {product.description}
                  </p>

                  <ul className="mt-6 space-y-2">
                    {product.highlights.slice(0, 3).map((highlight) => (
                      <li
                        key={highlight.title}
                        className="flex items-start gap-2 text-sm text-ink/65"
                      >
                        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700">
                          <Check className="h-3 w-3" />
                        </span>
                        {highlight.title}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {product.modules.slice(0, 5).map((module) => (
                      <span
                        key={module.name}
                        className="rounded-full bg-surface px-2.5 py-1 text-[11px] text-ink/50 ring-1 ring-ink/5"
                      >
                        {module.name}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex flex-col gap-3 pt-7 sm:flex-row">
                    <ButtonLink href={product.detailPath}>
                      Explore {product.name}
                      <ArrowRight />
                    </ButtonLink>
                    <ButtonLink href={product.url} external variant="outline">
                      Open the app
                      <ArrowUpRight />
                    </ButtonLink>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CtaSection />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productsJsonLd) }}
      />
    </>
  );
}
