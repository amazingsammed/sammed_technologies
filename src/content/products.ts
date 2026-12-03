export type ProductItem = {
  slug: string;
  name: string;
  taglineLead: string;
  taglineAccent: string;
  description: string;
  url: string;
  docsUrl: string;
  categoryLabel: string;
  category: string;
  operatingSystem: string;
  pricingNote: string;
  offer?: {
    low: string;
    high: string;
    currency: string;
    count: number;
  };
  highlights: { title: string; description: string }[];
  modules: string[];
};

export const miniPos: ProductItem = {
  slug: "mini-pos",
  name: "Mini POS",
  taglineLead: "Run the counter.",
  taglineAccent: "Keep the books.",
  description:
    "Mini POS is our full-stack point-of-sale, inventory and accounting workspace for businesses in Ghana. Sell at the counter, record purchases, move stock between stores and close the books — from the same records, without a spreadsheet at the end of the day.",
  url: "https://mpos.sammedtech.com/",
  docsUrl: "https://mpos.sammedtech.com/documentation",
  categoryLabel: "Point of sale",
  category: "BusinessApplication",
  operatingSystem: "Web, Android",
  pricingNote: "From GH₵50 per user / month · Multi-store · Same account as the mobile POS app",
  offer: { low: "50", high: "500", currency: "GHS", count: 3 },
  highlights: [
    {
      title: "Counter to books",
      description:
        "Cash and credit sales, receipts, sales orders and returns in one flow.",
    },
    {
      title: "Stock that follows",
      description:
        "Per-store prices, transfers, adjustments and weighted average cost.",
    },
    {
      title: "Real double-entry",
      description:
        "Every document posts balanced ledger lines, journals and dimensions.",
    },
    {
      title: "Reports you can share",
      description:
        "Six report views with store and date filters, exported to CSV.",
    },
  ],
  modules: [
    "Sales",
    "Purchases",
    "Inventory",
    "Accounting",
    "People",
    "Receipts & payments",
    "Reports",
    "Settings",
  ],
};

export const schoolManager: ProductItem = {
  slug: "school-manager",
  name: "School Manager",
  taglineLead: "Every student. Every fee.",
  taglineAccent: "One clear record.",
  description:
    "School Manager brings admissions, staff, classes, subjects, fees and receipts into a single workspace built for primary and secondary schools. A record is entered once, and the office can trust it all term.",
  url: "https://school.sammedtech.com/",
  docsUrl: "https://school.sammedtech.com/documentation",
  categoryLabel: "School management",
  category: "BusinessApplication",
  operatingSystem: "Web",
  pricingNote: "Term-based billing · Built for primary and secondary schools · Nothing to install",
  highlights: [
    {
      title: "Admissions that stay complete",
      description:
        "Student and guardian details captured once and kept current for every term.",
    },
    {
      title: "Fees that add up",
      description:
        "Itemised term bills for tuition, books or transport, with automatic totals.",
    },
    {
      title: "Receipts with a trail",
      description:
        "Record payments against a student and reverse mistakes without deleting history.",
    },
    {
      title: "One term to the next",
      description:
        "Promote students at the end of the session and publish announcements to staff and families.",
    },
  ],
  modules: [
    "Dashboard",
    "Students",
    "Teachers",
    "Classes & subjects",
    "Billing",
    "Receipts & reversals",
    "Promotion & announcements",
    "Users & settings",
  ],
};

export const products: ProductItem[] = [miniPos, schoolManager];
