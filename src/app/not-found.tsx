import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/button";
import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";

const links = [
  {
    href: "/services",
    title: "Services",
    description: "Web, mobile, desktop, business systems, 3D and software support.",
  },
  {
    href: "/apps",
    title: "Apps",
    description: "Six products live on Google Play.",
  },
  {
    href: "/work",
    title: "Our work",
    description: "Case studies from the apps we have shipped.",
  },
  {
    href: "/contact",
    title: "Contact",
    description: "Tell us what you are working on.",
  },
];

export const metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <>
      <PageHero
        eyebrow="404"
        title="That page is not here."
        description="The link may be old, or the page may have moved. Let's get you back to something useful."
      />
      <section className="bg-white py-20">
        <Container>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group rounded-2xl border border-ink/10 bg-white p-6 transition hover:-translate-y-1 hover:border-brand-500/30 hover:shadow-card"
              >
                <p className="text-base font-semibold text-ink">{link.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink/55">
                  {link.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-brand-700">
                  Go
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
          <ButtonLink href="/" variant="outline" className="mt-8">
            <ArrowLeft />
            Back home
          </ButtonLink>
        </Container>
      </section>
    </>
  );
}
