import { Container } from "@/components/container";
import { StatStrip } from "@/components/stat-strip";
import { site } from "@/content/site";

export function ProofStrip() {
  return (
    <section className="relative z-10 -mt-10 pb-2">
      <Container>
        <StatStrip items={site.stats} className="shadow-lift" />
      </Container>
    </section>
  );
}
