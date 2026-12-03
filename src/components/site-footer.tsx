import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone, Play } from "lucide-react";
import { AppIcon } from "@/components/app-icon";
import { Container } from "@/components/container";
import { LinkedinIcon } from "@/components/linkedin-icon";
import { Logo } from "@/components/logo";
import { apps } from "@/content/apps";
import { miniPos, schoolManager } from "@/content/products";
import { services } from "@/content/services";
import { site } from "@/content/site";

const featuredApps = apps.filter((app) =>
  ["waec-past-questions", "wassce-2025", "my-storekeeper"].includes(app.slug),
);

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink-950 text-white">
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-40" />
      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-brand-600/20 blur-[120px]" />

      <Container className="relative">
        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.9fr_1fr] lg:gap-10">
          <div>
            <Logo light />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/55">
              A software development company in Kumasi, building web platforms,
              mobile apps, desktop tools, business systems and 3D visuals for
              organisations in Ghana and beyond.
            </p>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-white/45">
              Software servicing for Excel, TallyPrime, Manager.io, Infor
              SunSystems and QuickBooks.
            </p>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-white/45">
              Sammed Technologies is also known as Sammed Technology or Sammed
              Tech. Official site: sammedtech.com.
            </p>
            <p className="mt-2 max-w-xs text-xs leading-relaxed text-white/45">
              Formerly {site.formerDomain}, which has been retired and is no
              longer active. sammedtech.com is our only official website.
            </p>
            <div className="mt-6 flex flex-col gap-3 text-sm text-white/60">
              <a
                href={site.phoneHref}
                className="inline-flex items-center gap-2 transition-colors hover:text-white"
              >
                <Phone className="h-4 w-4 text-accent" />
                {site.phone}
              </a>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-white"
              >
                <Mail className="h-4 w-4 text-accent" />
                {site.email}
              </a>
              <span className="inline-flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                {site.address}
              </span>
              <a
                href={site.founderLinkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-white"
              >
                <LinkedinIcon className="h-4 w-4 text-accent" />
                Founder on LinkedIn
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white/55">
              Company
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <Link
                  href="/products"
                  className="text-white/65 transition-colors hover:text-white"
                >
                  Products
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-white/65 transition-colors hover:text-white"
                >
                  About us
                </Link>
              </li>
              <li>
                <Link
                  href="/work"
                  className="text-white/65 transition-colors hover:text-white"
                >
                  Our work
                </Link>
              </li>
              <li>
                <Link
                  href="/apps"
                  className="text-white/65 transition-colors hover:text-white"
                >
                  Apps
                </Link>
              </li>
              <li>
                <a
                  href={miniPos.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-white/65 transition-colors hover:text-white"
                >
                  Mini POS
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href={schoolManager.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-white/65 transition-colors hover:text-white"
                >
                  School Manager
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-white/65 transition-colors hover:text-white"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/software-development-kumasi"
                  className="text-white/65 transition-colors hover:text-white"
                >
                  Software in Kumasi
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-white/65 transition-colors hover:text-white"
                >
                  Privacy
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white/55">
              Services
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-white/65 transition-colors hover:text-white"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white/55">
              On Google Play
            </h3>
            <ul className="mt-5 space-y-4">
              {featuredApps.map((app) => (
                <li key={app.slug}>
                  <a
                    href={app.playStore}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3"
                  >
                    <AppIcon
                      src={app.icon}
                      alt=""
                      className="h-9 w-9 rounded-xl"
                    />
                    <span className="min-w-0">
                      <span className="block truncate text-sm text-white/70 transition-colors group-hover:text-white">
                        {app.name}
                      </span>
                      <span className="block text-xs text-white/55">
                        {app.downloads} downloads
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={site.playStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent-300"
            >
              <Play className="h-4 w-4" />
              All apps
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-6 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Registered software company in Ghana
          </p>
        </div>
      </Container>
    </footer>
  );
}
