import type { ReactNode } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Check,
  GraduationCap,
  Store,
} from "lucide-react";
import { ButtonLink } from "@/components/button";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import {
  products,
  type ProductItem,
} from "@/content/products";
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
    featureList: product.modules,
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
                <Reveal
                  delay={80}
                  className={cn(reversed && "lg:order-1")}
                >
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
        <ButtonLink href={product.url} external>
          Explore {product.name}
          <ArrowUpRight />
        </ButtonLink>
        <ButtonLink href={product.docsUrl} external variant="outline">
          <BookOpen />
          Documentation
        </ButtonLink>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-ink/45">
        {product.pricingNote}
      </p>

      <ul className="mt-5 flex flex-wrap gap-1.5">
        {product.modules.map((module) => (
          <li
            key={module}
            className="rounded-full bg-white px-2.5 py-1 text-[11px] text-ink/50 ring-1 ring-ink/5"
          >
            {module}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProductPreview({ product }: { product: ProductItem }) {
  if (product.slug === "mini-pos") {
    return <MiniPosPreview />;
  }

  return <SchoolManagerPreview />;
}

function PreviewWindow({
  label,
  caption,
  children,
}: {
  label: string;
  caption: string;
  children: ReactNode;
}) {
  return (
    <div className="relative mx-auto w-full max-w-[34rem] lg:max-w-none">
      <div className="pointer-events-none absolute -inset-4 rounded-[2.5rem] bg-brand-500/10 blur-2xl" />

      <div
        role="img"
        aria-label={label}
        className="relative overflow-hidden rounded-[2rem] border border-ink/10 bg-ink p-5 text-white shadow-lift sm:p-6"
      >
        <div className="pointer-events-none absolute inset-0 grid-lines opacity-60" />
        <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-brand-500/25 blur-3xl" />

        <div className="relative">{children}</div>

        <p className="relative mt-3 text-center text-[10px] text-white/25">
          {caption}
        </p>
      </div>
    </div>
  );
}

function PreviewHeader({
  mark,
  name,
  subtitle,
}: {
  mark: string;
  name: string;
  subtitle: string;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-2.5">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent text-sm font-bold text-ink">
          {mark}
        </span>
        <div>
          <p className="text-sm font-semibold">{name}</p>
          <p className="text-[10px] text-white/40">{subtitle}</p>
        </div>
      </div>
      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] text-white/60">
        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
        Live
      </span>
    </div>
  );
}

function ContextRow({
  label,
  icon,
  value,
}: {
  label: string;
  icon: ReactNode;
  value: string;
}) {
  return (
    <div className="mt-5 flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2">
      <span className="text-[9px] font-semibold uppercase tracking-[0.14em] text-white/35">
        {label}
      </span>
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white/75">
        {icon}
        {value}
      </span>
    </div>
  );
}

function PreviewChips({ items }: { items: string[] }) {
  return (
    <div className="mt-4 flex flex-wrap items-center gap-2 text-[10px]">
      {items.map((item) => (
        <span
          key={item}
          className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1.5 text-white/55 ring-1 ring-white/10"
        >
          <Check className="h-3 w-3 text-accent" />
          {item}
        </span>
      ))}
    </div>
  );
}

const posDocuments = [
  { type: "Cash sale", ref: "INV-1042", amount: "1,240.00" },
  { type: "Purchase", ref: "PUR-0388", amount: "620.00" },
  { type: "Receipt", ref: "RCT-0191", amount: "480.00" },
];

function MiniPosPreview() {
  return (
    <PreviewWindow
      label="Preview of the Mini POS dashboard showing cash and credit sales, recent documents and a balanced ledger"
      caption="Product preview · sample data"
    >
      <PreviewHeader
        mark="M"
        name="Mini POS"
        subtitle="Dashboard · Product preview"
      />

      <ContextRow
        label="Active store"
        icon={<Store className="h-3.5 w-3.5 text-accent" />}
        value="Accra Main"
      />

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-accent p-4 text-ink">
          <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-ink/50">
            Cash sales today
          </p>
          <p className="mt-1 text-xl font-semibold tracking-tight sm:text-2xl">
            GH₵2,480
          </p>
          <p className="mt-1 text-[10px] font-medium text-ink/55">
            +12.4% this week
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
          <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-white/35">
            Credit sales
          </p>
          <p className="mt-1 text-xl font-semibold tracking-tight sm:text-2xl">
            GH₵1,160
          </p>
          <p className="mt-1 text-[10px] text-white/35">Ledger posted</p>
        </div>
      </div>

      <div className="mt-4 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
          <span className="text-[9px] font-semibold uppercase tracking-[0.14em] text-white/35">
            Recent documents
          </span>
          <span className="text-[10px] text-white/30">Today</span>
        </div>
        <ul>
          {posDocuments.map((document) => (
            <li
              key={document.ref}
              className="flex items-center justify-between gap-3 border-b border-white/5 px-4 py-2.5 text-xs last:border-b-0"
            >
              <span className="flex min-w-0 items-center gap-2">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" />
                <span className="truncate text-white/60">{document.type}</span>
                <span className="font-mono text-[10px] text-white/25">
                  {document.ref}
                </span>
              </span>
              <span className="shrink-0 font-medium text-white/80">
                GH₵{document.amount}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <PreviewChips
        items={["Ledger balanced", "Stock updated across every store"]}
      />
    </PreviewWindow>
  );
}

const schoolReceipts = [
  {
    initials: "AY",
    name: "Amina Yusuf",
    detail: "Primary 3 · Term 2",
    amount: "GH₵ 1,250",
    status: "Paid",
  },
  {
    initials: "KM",
    name: "Kwame Mensah",
    detail: "JHS 1 · Term 2",
    amount: "GH₵ 980",
    status: "Part",
  },
];

function SchoolManagerPreview() {
  return (
    <PreviewWindow
      label="Preview of the School Manager dashboard showing students, fee collection and recent receipts"
      caption="Illustrative workspace · sample data"
    >
      <PreviewHeader
        mark="S"
        name="School Manager"
        subtitle="Dashboard · Product preview"
      />

      <ContextRow
        label="School"
        icon={<GraduationCap className="h-3.5 w-3.5 text-accent" />}
        value="Greenfield Academy · Term 2"
      />

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-accent p-4 text-ink">
          <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-ink/50">
            Fee collection · Term 2
          </p>
          <p className="mt-1 text-xl font-semibold tracking-tight sm:text-2xl">
            72%
          </p>
          <p className="mt-1 text-[10px] font-medium text-ink/55">
            GH₵84,200 of GH₵116,900
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
          <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-white/35">
            Students
          </p>
          <p className="mt-1 text-xl font-semibold tracking-tight sm:text-2xl">
            320
          </p>
          <p className="mt-1 text-[10px] text-white/35">
            12 classes · 50 teachers
          </p>
        </div>
      </div>

      <div className="mt-4 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
          <span className="text-[9px] font-semibold uppercase tracking-[0.14em] text-white/35">
            Recent receipts
          </span>
          <span className="text-[10px] text-white/30">Term 2</span>
        </div>
        <ul>
          {schoolReceipts.map((receipt) => (
            <li
              key={receipt.initials}
              className="flex items-center gap-3 border-b border-white/5 px-4 py-2.5 last:border-b-0"
            >
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white/10 text-[9px] font-semibold text-white/60">
                {receipt.initials}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-xs text-white/70">
                  {receipt.name}
                </span>
                <span className="block text-[10px] text-white/30">
                  {receipt.detail}
                </span>
              </span>
              <span className="shrink-0 text-right">
                <span className="block text-xs font-medium text-white/80">
                  {receipt.amount}
                </span>
                <span
                  className={cn(
                    "mt-0.5 inline-block rounded-full px-1.5 py-0.5 text-[9px] font-medium",
                    receipt.status === "Paid"
                      ? "bg-accent/15 text-accent"
                      : "bg-white/10 text-white/50",
                  )}
                >
                  {receipt.status}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>

      <PreviewChips
        items={["Admission created · Amina Yusuf", "Receipt RCP-1042 · Paid"]}
      />
    </PreviewWindow>
  );
}
