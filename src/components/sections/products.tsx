import { ArrowRight, ArrowUpRight, BookOpen, Check } from "lucide-react";
import { ButtonLink } from "@/components/button";
import { Container } from "@/components/container";
import { ProductPreview } from "@/components/product-preview";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { products, type ProductItem } from "@/content/products";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

const productsJsonLd = {
  "@context": "https://schema.org",
  "@graph": products.map((product) => ({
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
  })),
};

export function ProductsSection() {
  return (
    <section id="products" className="bg-surface py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Our products"
            title={
              <>
                Software we build,{" "}
                <span className="text-brand-600">run and support.</span>
              </>
            }
            description="Beyond client work, we build and operate our own platforms — a point-of-sale workspace for retail and a school management system for primary and secondary schools."
          />
          <ButtonLink
            href="/products"
            variant="outline"
            size="sm"
            className="w-fit shrink-0"
          >
            All products
            <ArrowRight />
          </ButtonLink>
        </div>

        <div className="mt-14 space-y-16 sm:mt-16 sm:space-y-20">
          {products.map((product, index) => {
            const reversed = index % 2 === 1;

            return (
              <div
                key={product.slug}
                className={cn(
                  "grid items-center gap-12 lg:grid-cols-2 lg:gap-16",
                  index > 0 && "border-t border-ink/10 pt-16 sm:pt-20",
                )}
              >
                <Reveal className={cn(reversed && "lg:order-2")}>
                  <ProductCopy product={product} />
                </Reveal>
                <Reveal delay={80} className={cn(reversed && "lg:order-1")}>
                  <ProductPreview product={product} />
                </Reveal>
              </div>
            );
          })}
        </div>
      </Container>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productsJsonLd) }}
      />
    </section>
  );
}

function ProductCopy({ product }: { product: ProductItem }) {
  return (
    <div id={product.slug} className="scroll-mt-28">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">
        {product.categoryLabel}
      </p>
      <h3 className="mt-3 text-2xl font-semibold leading-tight tracking-tight text-ink sm:text-3xl lg:text-[2rem]">
        {product.taglineLead}{" "}
        <span className="text-brand-600">{product.taglineAccent}</span>
      </h3>
      <p className="mt-4 text-base leading-relaxed text-ink/60">
        {product.description}
      </p>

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

      <div className="mt-7 flex flex-col gap-3 sm:flex-row">
        <ButtonLink href={product.detailPath}>
          Explore {product.name}
          <ArrowRight />
        </ButtonLink>
        <ButtonLink href={product.url} external variant="outline">
          Open the app
          <ArrowUpRight />
        </ButtonLink>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-ink/45">
        {product.pricingNote}
      </p>

      <ul className="mt-5 flex flex-wrap gap-1.5">
        {product.modules.map((module) => (
          <li
            key={module.name}
            className="rounded-full bg-white px-2.5 py-1 text-[11px] text-ink/50 ring-1 ring-ink/5"
          >
            {module.name}
          </li>
        ))}
      </ul>

      <a
        href={product.docsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-ink/45 underline underline-offset-4 transition hover:text-ink"
      >
        <BookOpen className="h-3.5 w-3.5" />
        Read the documentation
      </a>
    </div>
  );
}
