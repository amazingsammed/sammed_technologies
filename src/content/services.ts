export type ServiceAccent =
  | "blue"
  | "violet"
  | "emerald"
  | "amber"
  | "rose"
  | "cyan";

export type ServiceItem = {
  slug: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  summary: string;
  description: string;
  icon: "code" | "smartphone" | "database" | "cube" | "wrench" | "monitor";
  accent: ServiceAccent;
  bullets: string[];
  deliverables: string[];
  stack: string[];
  outcomes: string[];
  idealFor: string[];
};

export const services: ServiceItem[] = [
  {
    slug: "web-and-software-development",
    title: "Web Application Development in Ghana",
    shortTitle: "Web & Software",
    eyebrow: "Web platforms",
    summary:
      "Web application development in Ghana — fast, responsive websites and web platforms built with Next.js, Laravel and modern JavaScript.",
    description:
      "From marketing sites to dashboards and internal tools, we design and build web software that is fast, accessible and easy to maintain. Every build ships with clean structure, sensible content editing and analytics, so you can see what is working and change it without calling a developer.",
    icon: "code",
    accent: "blue",
    bullets: [
      "Marketing sites and landing pages",
      "Laravel and PHP applications",
      "Dashboards and internal portals",
      "REST APIs and integrations",
      "SEO, speed and accessibility",
    ],
    deliverables: [
      "Discovery and scope",
      "Interface design",
      "Front-end and back-end build",
      "API and third-party integrations",
      "Deployment and handover",
    ],
    stack: [
      "Next.js",
      "Laravel",
      "React",
      "TypeScript",
      "Node.js",
      "Tailwind CSS",
    ],
    outcomes: [
      "A site that loads quickly on Ghanaian mobile networks",
      "A dashboard your team can use without training",
      "Content you can update without a developer",
    ],
    idealFor: [
      "Businesses replacing an outdated website",
      "Teams that need a customer or staff portal",
      "Founders launching a new product",
    ],
  },
  {
    slug: "custom-software-development",
    title: "Custom Software Development in Ghana",
    shortTitle: "Custom Software",
    eyebrow: "Built around your workflow",
    summary:
      "Custom software development in Ghana for internal tools, dashboards, integrations and workflows that off-the-shelf products do not fit.",
    description:
      "We build custom software for teams whose work does not fit a standard product — approval flows, field data collection, billing, reporting, stock and operations tools. We start with the process, design the smallest useful system, then build it with the database, integrations and permissions your team needs.",
    icon: "code",
    accent: "blue",
    bullets: [
      "Internal tools and staff portals",
      "Workflow and approval systems",
      "API and third-party integrations",
      "Database design and migration",
      "Dashboards and reporting",
    ],
    deliverables: [
      "Process mapping",
      "Data model and architecture",
      "Interface design",
      "Build and integration",
      "Training and handover",
    ],
    stack: [
      "Next.js",
      "Laravel",
      "Node.js",
      "SQL Server",
      "MySQL",
      "REST APIs",
    ],
    outcomes: [
      "A system that matches how your team works",
      "Fewer spreadsheets and manual handoffs",
      "Data you can report on without re-entry",
    ],
    idealFor: [
      "Teams running critical work in spreadsheets",
      "Organisations with a process no product covers",
      "Businesses connecting existing systems",
    ],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development in Ghana",
    shortTitle: "Mobile Apps",
    eyebrow: "Android & cross-platform",
    summary:
      "Mobile app development in Ghana for Android and iOS, built with Flutter for real devices and real networks.",
    description:
      "We build and publish cross-platform apps with Flutter — from concept and interface design to Play Store release and updates. Our own apps have reached more than 250,000 downloads, so we know what it takes to ship a product and keep supporting it after launch.",
    icon: "smartphone",
    accent: "violet",
    bullets: [
      "Flutter for Android and iOS",
      "Offline-first data design",
      "Play Store publishing",
      "Updates and long-term support",
    ],
    deliverables: [
      "Product definition",
      "UI and UX design",
      "App build and testing",
      "Play Store listing and release",
      "Post-launch updates",
    ],
    stack: [
      "Flutter",
      "React Native",
      "Kotlin",
      "Firebase",
      "REST APIs",
      "SQLite",
    ],
    outcomes: [
      "An app that still works when the network drops",
      "A listing that is ready for the Play Store",
      "A support plan for fixes and new features",
    ],
    idealFor: [
      "Businesses taking a service mobile",
      "Founders validating a consumer app",
      "Organisations replacing paper processes",
    ],
  },
  {
    slug: "desktop-application-development",
    title: "Desktop Application Development in Ghana",
    shortTitle: "Desktop Apps",
    eyebrow: "Windows desktop",
    summary:
      "Windows desktop applications built in Ghana with C# and WinForms in Visual Studio.",
    description:
      "We build dependable Windows desktop tools for offices, shops and field teams — from data entry and inventory systems to reporting tools that run on the machines your staff already use. We use C# and WinForms in Visual Studio, with SQL Server or MySQL underneath.",
    icon: "monitor",
    accent: "cyan",
    bullets: [
      "Windows desktop applications",
      "C# and WinForms in Visual Studio",
      "SQL Server and MySQL data",
      "Offline-friendly office tools",
    ],
    deliverables: [
      "Process mapping",
      "Desktop interface design",
      "C# and WinForms build",
      "Database integration",
      "Installer and handover",
    ],
    stack: [
      "C#",
      "WinForms",
      "Visual Studio",
      "SQL Server",
      "MySQL",
      ".NET",
    ],
    outcomes: [
      "A desktop tool staff can run without a browser",
      "Data stored in a database you control",
      "An installer and documentation for handover",
    ],
    idealFor: [
      "Offices replacing Excel-based processes",
      "Shops with a fixed counter machine",
      "Teams that need offline desktop tools",
    ],
  },
  {
    slug: "database-and-business-systems",
    title: "Database & Business Systems in Ghana",
    shortTitle: "Business Systems",
    eyebrow: "Operations",
    summary:
      "Inventory, sales and reporting tools built in Ghana on SQL Server, MySQL and modern web technology.",
    description:
      "We design databases and business applications that keep stock, sales, customers and reporting in one place — on the web or on a desktop. Built for shop floors and back offices, with roles and permissions so the right people see the right data, and reports that help you make decisions instead of hunting for numbers.",
    icon: "database",
    accent: "emerald",
    bullets: [
      "Inventory and sales systems",
      "Customer and supplier records",
      "SQL Server and MySQL databases",
      "Reports and analytics",
      "Roles and permissions",
    ],
    deliverables: [
      "Process mapping",
      "Data model and database design",
      "System build",
      "Data migration",
      "Training and documentation",
    ],
    stack: [
      "SQL Server",
      "MySQL",
      "PostgreSQL",
      "Node.js",
      "React",
      "Power BI",
    ],
    outcomes: [
      "Stock levels you can trust",
      "Sales and credit records in one place",
      "Reports ready when you need them",
    ],
    idealFor: [
      "Shops and distributors",
      "Schools and training centres",
      "Small teams running on spreadsheets",
    ],
  },
  {
    slug: "3d-animation-and-graphics",
    title: "3D Animation & Graphics in Ghana",
    shortTitle: "3D & Graphics",
    eyebrow: "Visual production",
    summary:
      "Product visuals, motion and brand assets made in Ghana that make your work memorable.",
    description:
      "From 3D product animation to posters and social media graphics, our design team helps businesses present their work clearly and professionally. We handle the full pipeline — modelling, lighting, rendering and final delivery — so you get assets that are ready for the web, print and social.",
    icon: "cube",
    accent: "amber",
    bullets: [
      "3D modelling and rendering",
      "Product and explainer animation",
      "Posters, flyers and social assets",
      "Brand and campaign visuals",
    ],
    deliverables: [
      "Concept and storyboard",
      "3D modelling",
      "Lighting and animation",
      "Rendering",
      "Final delivery in required formats",
    ],
    stack: ["Blender", "Photoshop", "Illustrator", "After Effects"],
    outcomes: [
      "Product visuals that look consistent across channels",
      "Short animations that explain what you do",
      "Campaign assets delivered on schedule",
    ],
    idealFor: [
      "Businesses launching a product",
      "Brands that need campaign visuals",
      "Teams presenting to clients or investors",
    ],
  },
  {
    slug: "hardware-and-it-support",
    title: "IT & Software Support in Ghana",
    shortTitle: "IT & Software",
    eyebrow: "Support & servicing",
    summary:
      "Hardware, networks and business software support for offices, schools and shops across Ghana.",
    description:
      "We help teams choose, set up and maintain the hardware and systems they rely on every day — from workstations and networking to software installation, backups and troubleshooting. We also service and support business software including Microsoft Excel, TallyPrime, Manager.io, Infor SunSystems and QuickBooks, from setup and troubleshooting to reporting and training.",
    icon: "wrench",
    accent: "rose",
    bullets: [
      "Excel, TallyPrime, QuickBooks",
      "Manager.io & Infor SunSystems",
      "Hardware procurement advice",
      "Network and workstation setup",
      "Maintenance and backups",
    ],
    deliverables: [
      "Needs assessment",
      "Hardware setup and configuration",
      "Software setup and troubleshooting",
      "Reporting and training",
      "Support plan",
    ],
    stack: [
      "Microsoft Excel",
      "TallyPrime",
      "Manager.io",
      "Infor SunSystems",
      "QuickBooks",
      "Windows",
      "Networking",
    ],
    outcomes: [
      "Business software that is configured correctly and supported",
      "Reports and data you can trust",
      "A reliable office network and backup plan",
    ],
    idealFor: [
      "Teams running TallyPrime, QuickBooks or Manager.io",
      "Offices that need Excel and SunSystems support",
      "Schools and shops with mixed hardware and software needs",
    ],
  },
];

export const serviceAccents: Record<
  ServiceAccent,
  { tile: string; text: string; ring: string; bar: string; soft: string }
> = {
  blue: {
    tile: "bg-brand-500/12",
    text: "text-brand-600",
    ring: "ring-brand-500/20",
    bar: "bg-brand-500",
    soft: "bg-brand-50",
  },
  violet: {
    tile: "bg-violet-500/12",
    text: "text-violet-700",
    ring: "ring-violet-500/20",
    bar: "bg-violet-500",
    soft: "bg-violet-50",
  },
  emerald: {
    tile: "bg-emerald-500/12",
    text: "text-emerald-700",
    ring: "ring-emerald-500/20",
    bar: "bg-emerald-500",
    soft: "bg-emerald-50",
  },
  amber: {
    tile: "bg-amber-500/15",
    text: "text-amber-700",
    ring: "ring-amber-500/20",
    bar: "bg-amber-500",
    soft: "bg-amber-50",
  },
  rose: {
    tile: "bg-rose-500/12",
    text: "text-rose-700",
    ring: "ring-rose-500/20",
    bar: "bg-rose-500",
    soft: "bg-rose-50",
  },
  cyan: {
    tile: "bg-cyan-500/12",
    text: "text-cyan-700",
    ring: "ring-cyan-500/20",
    bar: "bg-cyan-500",
    soft: "bg-cyan-50",
  },
};
