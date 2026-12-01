export type AppAccent = "blue" | "green" | "amber" | "violet" | "rose" | "slate";

export type AppItem = {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  category: string;
  downloads: string;
  rating?: string;
  reviews?: string;
  packageId: string;
  playStore: string;
  icon: string;
  screens: string[];
  highlights: string[];
  accent: AppAccent;
  featured?: boolean;
};

export const apps: AppItem[] = [
  {
    slug: "waec-past-questions",
    name: "WAEC Past Questions",
    shortName: "WAEC",
    tagline: "WASSCE & BECE past questions, solved offline.",
    description:
      "A study companion for junior and senior high school students. Practise real exam questions by subject and year, get instant feedback, and keep studying when the data runs out.",
    category: "Education",
    downloads: "100K+",
    rating: "3.8",
    reviews: "386 reviews",
    packageId: "com.aioapp.past_questions",
    playStore:
      "https://play.google.com/store/apps/details?id=com.aioapp.past_questions",
    icon: "/apps/waec.png",
    screens: ["/apps/screens/waec-1.jpg", "/apps/screens/waec-2.jpg"],
    highlights: [
      "Offline question bank",
      "Subject and year filters",
      "Instant scoring and feedback",
      "Step-by-step solutions",
    ],
    accent: "blue",
    featured: true,
  },
  {
    slug: "wassce-2025",
    name: "Past Question WASSCE 2025",
    shortName: "WASSCE",
    tagline: "The 2025 WASSCE question bank in your pocket.",
    description:
      "Focused revision for candidates sitting the 2025 WASSCE. Browse past questions, work through papers at your own pace, and check your answers as you go.",
    category: "Books & Reference",
    downloads: "10K+",
    rating: "4.1",
    packageId: "com.trustmedia.wassce",
    playStore:
      "https://play.google.com/store/apps/details?id=com.trustmedia.wassce",
    icon: "/apps/wassce.png",
    screens: ["/apps/screens/wassce-1.jpg", "/apps/screens/wassce-2.jpg"],
    highlights: [
      "2025 exam focus",
      "Past paper practice",
      "Answer checking",
      "Built for low-data use",
    ],
    accent: "violet",
  },
  {
    slug: "accounting-and-finance",
    name: "Accounting & Finance",
    shortName: "Accounting",
    tagline: "Accounting standards and finance notes, always to hand.",
    description:
      "A quick reference for accounting and finance students and professionals. Look up standards, revise core concepts, and keep the essentials available without carrying a textbook.",
    category: "Education",
    downloads: "5K+",
    packageId: "com.trustmedia.accounting",
    playStore:
      "https://play.google.com/store/apps/details?id=com.trustmedia.accounting",
    icon: "/apps/accounting.png",
    screens: ["/apps/screens/accounting-1.jpg"],
    highlights: [
      "Accounting standards",
      "Finance fundamentals",
      "Clean reading layout",
      "Works offline",
    ],
    accent: "green",
  },
  {
    slug: "handbook-all-in-one",
    name: "Handbook (All in One)",
    shortName: "Handbook",
    tagline: "One reference app for everyday study and work.",
    description:
      "A compact reference library that brings commonly needed notes and guides into a single app, so you can find what you need without switching between downloads.",
    category: "Education",
    downloads: "1K+",
    rating: "5.0",
    packageId: "com.aioapp.trustmedia",
    playStore:
      "https://play.google.com/store/apps/details?id=com.aioapp.trustmedia",
    icon: "/apps/handbook.png",
    screens: ["/apps/screens/handbook-1.jpg"],
    highlights: [
      "Multiple references in one app",
      "Simple navigation",
      "Readable typography",
      "Lightweight install",
    ],
    accent: "amber",
  },
  {
    slug: "markdown-chief-editor",
    name: "Markdown Chief Editor",
    shortName: "Markdown",
    tagline: "A focused .md editor for writing and previewing Markdown.",
    description:
      "A straightforward Markdown editor for notes, documentation and drafts. Write in plain text, preview the formatted result, and keep your files portable.",
    category: "Tools",
    downloads: "1K+",
    rating: "4.0",
    packageId: "com.trustmedia.markdownapp",
    playStore:
      "https://play.google.com/store/apps/details?id=com.trustmedia.markdownapp",
    icon: "/apps/markdown.png",
    screens: ["/apps/screens/markdown-1.jpg"],
    highlights: [
      "Markdown editing",
      "Live preview",
      "Portable .md files",
      "Distraction-free layout",
    ],
    accent: "slate",
  },
  {
    slug: "my-storekeeper",
    name: "My Storekeeper",
    shortName: "Storekeeper",
    tagline: "Inventory, sales and customer records for small shops.",
    description:
      "A business app for shop owners who have outgrown notebooks. Track stock, record sales and credit, manage customers, and see what is moving — all from one place.",
    category: "Business",
    downloads: "500+",
    packageId: "com.trustmedia.mystorekeeper",
    playStore:
      "https://play.google.com/store/apps/details?id=com.trustmedia.mystorekeeper",
    icon: "/apps/storekeeper.png",
    screens: [
      "/apps/screens/storekeeper-1.jpg",
      "/apps/screens/storekeeper-2.jpg",
    ],
    highlights: [
      "Inventory and stock alerts",
      "Sales and credit tracking",
      "Customer records",
      "Sales and stock reports",
    ],
    accent: "rose",
    featured: true,
  },
];

export const appCount = apps.length;

export const totalDownloads = "250K+";

export const appAccents: Record<
  AppAccent,
  { tile: string; text: string; ring: string; soft: string }
> = {
  blue: {
    tile: "bg-brand-500/15",
    text: "text-brand-600",
    ring: "ring-brand-500/20",
    soft: "bg-brand-50",
  },
  green: {
    tile: "bg-emerald-500/15",
    text: "text-emerald-700",
    ring: "ring-emerald-500/20",
    soft: "bg-emerald-50",
  },
  amber: {
    tile: "bg-amber-500/15",
    text: "text-amber-700",
    ring: "ring-amber-500/20",
    soft: "bg-amber-50",
  },
  violet: {
    tile: "bg-violet-500/15",
    text: "text-violet-700",
    ring: "ring-violet-500/20",
    soft: "bg-violet-50",
  },
  rose: {
    tile: "bg-rose-500/15",
    text: "text-rose-700",
    ring: "ring-rose-500/20",
    soft: "bg-rose-50",
  },
  slate: {
    tile: "bg-slate-500/15",
    text: "text-slate-700",
    ring: "ring-slate-500/20",
    soft: "bg-slate-100",
  },
};
