import { AboutTeaser } from "@/components/sections/about-teaser";
import { CtaSection } from "@/components/sections/cta-section";
import { FeaturedAppsSection } from "@/components/sections/featured-apps";
import { Hero } from "@/components/sections/hero";
import { ProcessSection } from "@/components/sections/process-section";
import { ProductsSection } from "@/components/sections/products";
import { ProofStrip } from "@/components/sections/proof-strip";
import { ServicesSection } from "@/components/sections/services-section";
import { TechStackSection } from "@/components/sections/tech-stack";
import { WorkSection } from "@/components/sections/work-section";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProofStrip />
      <ServicesSection />
      <TechStackSection />
      <FeaturedAppsSection />
      <ProductsSection />
      <WorkSection />
      <ProcessSection />
      <AboutTeaser />
      <CtaSection />
    </>
  );
}
