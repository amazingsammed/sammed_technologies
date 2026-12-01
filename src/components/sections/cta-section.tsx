import { Mail, MessageCircle } from "lucide-react";
import { Badge } from "@/components/badge";
import { ButtonLink } from "@/components/button";
import { Container } from "@/components/container";
import { site, whatsappLink } from "@/content/site";

export function CtaSection() {
  return (
    <section className="bg-white pb-20 pt-4 sm:pb-24">
      <Container>
        <div className="relative overflow-hidden rounded-[2.5rem] bg-ink px-6 py-14 text-center sm:px-12 sm:py-20">
          <div className="pointer-events-none absolute inset-0 grid-lines opacity-60" />
          <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-brand-600/30 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-24 right-0 h-64 w-64 rounded-full bg-accent/10 blur-[90px]" />

          <div className="relative">
            <Badge tone="dark" dot>
              Let&apos;s build
            </Badge>
            <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Have an idea?{" "}
              <span className="text-accent">Let&apos;s make it real.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/55">
              Tell us what you are working on. We will reply within one working
              day with next steps — no pressure, no jargon.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <ButtonLink
                href={whatsappLink(
                  "Hi Sammed Technologies, I'd like to discuss a project.",
                )}
                external
                variant="accent"
                size="lg"
              >
                <MessageCircle />
                Chat on WhatsApp
              </ButtonLink>
              <ButtonLink
                href={`mailto:${site.email}`}
                variant="outlineLight"
                size="lg"
              >
                <Mail />
                Send an email
              </ButtonLink>
            </div>

            <p className="mt-5 text-xs text-white/35">
              {site.email} · {site.phone}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
