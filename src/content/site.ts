export const site = {
  name: "Sammed Technologies",
  shortName: "Sammed",
  alternateNames: [
    "Sammed Technology",
    "Sammed Technologies",
    "Sammed Tech",
    "Sammed Technologies Ghana",
    "Sammedtech",
  ],
  description:
    "Sammed Technologies is a software development company in Ghana. We build web, mobile, desktop and business systems, and service software including Excel, TallyPrime, Manager.io, Infor SunSystems and QuickBooks.",
  seoDescription:
    "Software development company in Ghana. Products, services, apps, work and about — web, mobile, desktop and business systems for Ghanaian organisations.",
  shortDescription:
    "Software development company in Ghana. Web, mobile, desktop and business systems, plus software servicing for Excel, TallyPrime, Manager.io, Infor SunSystems and QuickBooks.",
  url: "https://sammedtech.com",
  formerDomain: "sammedtechnologies.com",
  founderLinkedin:
    "https://www.linkedin.com/in/sammed-twumasi-71a742270/",
  email: "sammedtechnologies@gmail.com",
  phone: "+233 50 991 2357",
  phoneHref: "tel:+233509912357",
  whatsapp: "233509912357",
  address: "Ghana",
  addressShort: "Ghana",
  hours: "Monday–Friday, 9:00–17:00 GMT",
  founded: 2023,
  playStoreUrl:
    "https://play.google.com/store/apps/dev?id=6645321236975902974",
  nav: [
    { label: "Products", href: "/products" },
    { label: "Services", href: "/services" },
    { label: "Apps", href: "/apps" },
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  stats: [
    { value: "250K+", label: "App downloads" },
    { value: "6", label: "Apps on Google Play" },
    { value: "100K+", label: "WAEC app installs" },
    { value: "3+", label: "Years building" },
  ],
} as const;

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${site.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function mailtoLink(subject?: string, body?: string) {
  const params: string[] = [];
  if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
  if (body) params.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${site.email}${params.length ? `?${params.join("&")}` : ""}`;
}
