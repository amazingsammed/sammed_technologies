import type { Metadata, Viewport } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import Script from "next/script";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/content/site";
import { Analytics } from "@vercel/analytics/next"
import "./globals.css";

const defaultTitle =
  "Software Development Company in Ghana | Sammed Technologies";

// Search-engine ownership verification. Set these in the host's environment
// variables once the domain is added to Google Search Console / Bing Webmaster
// Tools; no code change or redeploy of content is needed beyond the env vars.
const verification: NonNullable<Metadata["verification"]> = {
  google: process.env.GOOGLE_SITE_VERIFICATION,
};

if (process.env.BING_SITE_VERIFICATION) {
  verification.other = {
    "msvalidate.01": process.env.BING_SITE_VERIFICATION,
  };
}

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: defaultTitle,
    template: "%s | Sammed Technologies",
  },
  description: site.seoDescription,
  applicationName: site.name,
  keywords: [
    "Sammed Technologies",
    "Sammed Technology",
    "Sammed Tech",
    "Sammedtech",
    "sammedtech.com",
    "Sammed Technologies Ghana",
    "software development company in Ghana",
    "custom software development in Ghana",
    "mobile app development in Ghana",
    "web application development Ghana",
    "school management system Ghana",
    "school fees management software Ghana",
    "POS software Ghana",
    "inventory management software Ghana",
    "accounting software for small businesses Ghana",
    "software company Ghana",
    "software development Ghana",
    "web development Ghana",
    "Flutter app development Ghana",
    "Laravel development Ghana",
    "desktop application development Ghana",
    "C# WinForms developer",
    "SQL Server development Ghana",
    "MySQL development Ghana",
    "software servicing Ghana",
    "TallyPrime support Ghana",
    "QuickBooks support Ghana",
    "Manager.io support",
    "Infor SunSystems support Ghana",
    "Excel support Ghana",
    "mobile app development Ghana",
    "Android app developers Ghana",
    "business systems Ghana",
    "database development Ghana",
    "3D animation Ghana",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "technology",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-48.png", type: "image/png", sizes: "48x48" },
      { url: "/favicon-96.png", type: "image/png", sizes: "96x96" },
      { url: "/favicon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/favicon-512.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: ["/favicon.ico"],
    apple: [
      { url: "/apple-touch-icon.png", type: "image/png", sizes: "180x180" },
    ],
  },
  verification,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_GH",
    url: site.url,
    siteName: site.name,
    title: defaultTitle,
    description: site.shortDescription,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Sammed Technologies — software built in Ghana for Ghanaian organisations",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: site.shortDescription,
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#070B1F",
};

const navDescriptions: Record<string, string> = {
  "/products": "Mini POS, School Manager and other software products.",
  "/services":
    "Custom software, web, mobile, desktop, business systems, 3D and support.",
  "/apps": "Android apps on Google Play with 250,000+ downloads.",
  "/work": "Case studies and products we designed, built and support.",
  "/about": "Company story, registration and founder.",
  "/contact": "Start a project via WhatsApp, email or phone.",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      alternateName: [...site.alternateNames],
      url: site.url,
      logo: `${site.url}/favicon-512.png`,
      email: site.email,
      telephone: "+233509912357",
      foundingDate: String(site.founded),
      founder: {
        "@type": "Person",
        name: "Sammed Twumasi",
        jobTitle: "Founder & Full-stack Developer",
        image: `${site.url}/founder-sammed-twumasi.jpg`,
        sameAs: [site.founderLinkedin],
      },
      description: site.shortDescription,
      disambiguatingDescription: `Formerly ${site.formerDomain}. That domain has been retired and is no longer active; ${site.url.replace("https://", "")} is the company's only official website.`,
      slogan: "Software built in Ghana. Built for how you work.",
      address: {
        "@type": "PostalAddress",
        addressCountry: "GH",
      },
      areaServed: {
        "@type": "Country",
        name: "Ghana",
      },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        telephone: "+233509912357",
        email: site.email,
        areaServed: "GH",
        availableLanguage: ["en"],
      },
      knowsAbout: [
        "Flutter",
        "Laravel",
        "Next.js",
        "SQL Server",
        "MySQL",
        "C#",
        "WinForms",
        "Visual Studio",
        "Microsoft Excel",
        "TallyPrime",
        "Manager.io",
        "Infor SunSystems",
        "QuickBooks",
      ],
      sameAs: [site.playStoreUrl, site.founderLinkedin],
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      alternateName: [...site.alternateNames],
      description: site.shortDescription,
      publisher: { "@id": `${site.url}/#organization` },
      inLanguage: "en-GH",
      hasPart: { "@id": `${site.url}/#navigation` },
    },
    {
      "@type": "ItemList",
      "@id": `${site.url}/#navigation`,
      name: "Main sections",
      description:
        "Products, services, apps, work, about and contact at Sammed Technologies.",
      itemListOrder: "https://schema.org/ItemListOrderAscending",
      numberOfItems: site.nav.length,
      itemListElement: site.nav.map((item, index) => ({
        "@type": "SiteNavigationElement",
        position: index + 1,
        name: item.label,
        description: navDescriptions[item.href],
        url: `${site.url}${item.href}`,
      })),
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-ink focus:shadow-lg"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5034627120549852"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      <Analytics/>
      </body>
    </html>
  );
}
