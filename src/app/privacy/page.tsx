import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Privacy",
  description:
    "How Sammed Technologies handles information on this website and in the apps we publish on Google Play.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Privacy"
        title="Privacy, in plain language."
        description="What this website does with your information, and where to find the details for our apps."
      />

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="max-w-3xl">
            <p className="text-sm text-ink/40">Last updated: December 2026</p>

            <div className="mt-8 space-y-10 text-ink/70">
              <div>
                <h2 className="text-xl font-semibold text-ink">
                  This website
                </h2>
                <p className="mt-3 text-sm leading-relaxed">
                  This website does not run its own accounts, database or
                  analytics platform. The contact form prepares a message and
                  opens WhatsApp or your email app; the details you type are not
                  sent to or stored on this website. If you contact us through
                  WhatsApp or email, the message is handled by that service and
                  by us so we can reply.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-ink">
                  Advertising and cookies
                </h2>
                <p className="mt-3 text-sm leading-relaxed">
                  This site uses Google AdSense to display advertising. Google
                  and its partners may use cookies to serve ads based on your
                  previous visits to this or other websites. You can learn more
                  about how Google uses data and manage ad personalisation in
                  your Google account settings.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-ink">
                  Our apps on Google Play
                </h2>
                <p className="mt-3 text-sm leading-relaxed">
                  Each app we publish has a Google Play listing with its own
                  data safety information and privacy policy. Those listings
                  describe what the app collects, how it is used and how you can
                  request deletion. Please refer to the listing for the specific
                  app you are using.
                </p>
                <p className="mt-3 text-sm leading-relaxed">
                  You can find all of our apps on the{" "}
                  <a
                    href={site.playStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-brand-700 underline underline-offset-4 hover:text-brand-800"
                  >
                    Sammed Technologies developer page
                  </a>
                  .
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-ink">
                  Your choices
                </h2>
                <p className="mt-3 text-sm leading-relaxed">
                  You can ask us what personal information we hold about you,
                  request a correction, or ask us to delete it. You can also
                  stop using our apps and request deletion through the contact
                  details in the relevant Play Store listing.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-ink">Contact</h2>
                <p className="mt-3 text-sm leading-relaxed">
                  Questions about privacy can be sent to{" "}
                  <a
                    href={`mailto:${site.email}`}
                    className="font-medium text-brand-700 underline underline-offset-4 hover:text-brand-800"
                  >
                    {site.email}
                  </a>{" "}
                  or{" "}
                  <a
                    href={site.phoneHref}
                    className="font-medium text-brand-700 underline underline-offset-4 hover:text-brand-800"
                  >
                    {site.phone}
                  </a>
                  . Our office is at {site.address}.
                </p>
              </div>
            </div>

            <div className="mt-10 rounded-2xl border border-ink/10 bg-surface p-5 text-sm text-ink/60">
              Looking for something else?{" "}
              <Link
                href="/contact"
                className="font-medium text-brand-700 underline underline-offset-4 hover:text-brand-800"
              >
                Contact the team
              </Link>{" "}
              or return to the{" "}
              <Link
                href="/"
                className="font-medium text-brand-700 underline underline-offset-4 hover:text-brand-800"
              >
                homepage
              </Link>
              .
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
