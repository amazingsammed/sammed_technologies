import type { Metadata, Viewport } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import Script from "next/script";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/content/site";
import "./globals.css";

const defaultTitle =
  "Sammed Technologies — Software development in Kumasi, Ghana";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: defaultTitle,
    template: "%s | Sammed Technologies",
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "software company Ghana",
    "software development Kumasi",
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
    "Sammed Technologies",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "technology",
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
        alt: "Sammed Technologies — software built in Kumasi, used across Ghana",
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
  icons: {
    icon: [{ url: "/wolf-icon.png", type: "image/png" }],
    apple: "/wolf-icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#070B1F",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      url: site.url,
      logo: `${site.url}/wolf-icon.png`,
      email: site.email,
      telephone: "+233509912357",
      foundingDate: "2023",
      founder: {
        "@type": "Person",
        name: "Sammed Twumasi",
        jobTitle: "Founder & Full-stack Developer",
        sameAs: [site.founderLinkedin],
      },
      description: site.shortDescription,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Daisy Street, Pankrono",
        addressLocality: "Kumasi",
        addressCountry: "GH",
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
      sameAs: [site.playStoreUrl],
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      description: site.shortDescription,
      publisher: { "@id": `${site.url}/#organization` },
      inLanguage: "en-GH",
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
      </body>
    </html>
  );
}
