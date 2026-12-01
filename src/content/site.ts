export const site = {
  name: "Sammed Technologies",
  shortName: "Sammed",
  description:
    "Sammed Technologies is a full-stack software development firm in Kumasi, Ghana. We build web platforms, mobile apps, Windows desktop tools and business systems with Next.js, Laravel, Flutter, SQL Server, MySQL and C# WinForms.",
  shortDescription:
    "Full-stack software development from Kumasi, Ghana. Web, mobile, desktop and business systems built with Next.js, Laravel, Flutter, SQL Server, MySQL and C# WinForms.",
  url: "https://sammedtech.com",
  email: "sammedtechnologies@gmail.com",
  phone: "+233 50 991 2357",
  phoneHref: "tel:+233509912357",
  whatsapp: "233509912357",
  address: "Daisy Street, Pankrono, Kumasi, Ghana",
  addressShort: "Pankrono, Kumasi",
  hours: "Monday–Friday, 9:00–17:00 GMT",
  founded: 2023,
  playStoreUrl:
    "https://play.google.com/store/apps/dev?id=6645321236975902974",
  nav: [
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
