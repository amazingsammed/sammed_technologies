export type ProductModule = {
  name: string;
  description: string;
};

export type ProductFaq = {
  question: string;
  answer: string;
};

export type ProductPlan = {
  name: string;
  price: string;
  serviceCharge: string;
  description: string;
  popular?: boolean;
};

export type ProductItem = {
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  heroTitleLead: string;
  heroTitleAccent: string;
  overviewTitle: string;
  overviewDescription: string;
  taglineLead: string;
  taglineAccent: string;
  description: string;
  url: string;
  docsUrl: string;
  pricingUrl?: string;
  detailPath: string;
  categoryLabel: string;
  category: string;
  operatingSystem: string;
  pricingFrom?: string;
  pricingNote: string;
  offer?: {
    low: string;
    high: string;
    currency: string;
    count: number;
  };
  plans?: ProductPlan[];
  roles?: { name: string; description: string }[];
  audience: string[];
  highlights: { title: string; description: string }[];
  modules: ProductModule[];
  faqs: ProductFaq[];
};

export const miniPos: ProductItem = {
  slug: "mini-pos",
  name: "Mini POS",
  metaTitle: "POS & Inventory Software in Ghana",
  metaDescription:
    "Mini POS is POS, inventory management and accounting software for small businesses in Ghana — multi-store stock, double-entry books and reports in one workspace.",
  heroTitleLead: "POS, inventory and accounting",
  heroTitleAccent: "software in Ghana.",
  overviewTitle: "One workspace from the counter to the books.",
  overviewDescription:
    "The counter and the back office work from the same records. There is no spreadsheet to reconcile at the end of the day and no separate stock count to maintain.",
  taglineLead: "Run the counter.",
  taglineAccent: "Keep the books.",
  description:
    "Mini POS is our full-stack point-of-sale, inventory management and accounting workspace for businesses in Ghana. Sell at the counter, record purchases, move stock between stores and close the books — from the same records, without a spreadsheet at the end of the day.",
  url: "https://mpos.sammedtech.com/",
  docsUrl: "https://mpos.sammedtech.com/documentation",
  pricingUrl: "https://mpos.sammedtech.com/pricing",
  detailPath: "/products/mini-pos",
  categoryLabel: "Point of sale",
  category: "BusinessApplication",
  operatingSystem: "Web, Android",
  pricingFrom: "GH₵50",
  pricingNote:
    "From GH₵50 per user / month · Multi-store · Same account as the mobile POS app",
  offer: { low: "50", high: "500", currency: "GHS", count: 3 },
  plans: [
    {
      name: "Standard",
      price: "GH₵50",
      serviceCharge: "GH₵100 service charge",
      description:
        "Full workspace on a shared database for a small team at one counter.",
    },
    {
      name: "Business",
      price: "GH₵150",
      serviceCharge: "GH₵500 service charge",
      description:
        "Adds SMS, a dedicated database and your own subdomain for a growing business.",
      popular: true,
    },
    {
      name: "Enterprise",
      price: "GH₵500",
      serviceCharge: "GH₵1,000 service charge",
      description:
        "Your own domain and a tailored deployment for larger organisations.",
    },
  ],
  audience: [
    "Shops and supermarkets",
    "Pharmacies and retail stores",
    "Distributors and wholesalers",
    "Multi-branch businesses",
  ],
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
    {
      name: "Sales",
      description:
        "Cash and credit sales, sales orders, returns, receipts and customer balances.",
    },
    {
      name: "Purchases",
      description:
        "Cash and credit purchases, purchase orders, returns and supplier payments.",
    },
    {
      name: "Inventory",
      description:
        "Items, groups, units, store transfers, adjustments and weighted average cost.",
    },
    {
      name: "Accounting",
      description:
        "Chart of accounts, account groups, journals, cash and bank accounts, dimensions.",
    },
    {
      name: "People",
      description:
        "Customer and supplier records linked to real ledger balances and statements.",
    },
    {
      name: "Receipts & payments",
      description:
        "Money in and out recorded against the right cash, bank or party account.",
    },
    {
      name: "Reports",
      description:
        "Transaction, customer, supplier, inventory, trial balance and profit views.",
    },
    {
      name: "Settings",
      description:
        "Profile, users, roles, stores and the forms behind every document.",
    },
  ],
  faqs: [
    {
      question: "What does Mini POS do?",
      answer:
        "Mini POS combines point of sale, purchasing, inventory, accounting and reporting in one workspace. A sale, purchase or stock document writes the inventory movement and the balanced accounting entry together, so the counter and the back office work from the same records.",
    },
    {
      question: "How much does POS software in Ghana cost?",
      answer:
        "Mini POS is priced per user, per month in Ghana cedis: Standard is GH₵50, Business is GH₵150 and Enterprise is GH₵500. Each plan has a separate service charge. Business adds SMS, a dedicated database and a subdomain; Enterprise adds your own domain and customisation.",
    },
    {
      question: "Does it manage inventory across several stores?",
      answer:
        "Yes. Items carry per-store prices and stock levels, and you can transfer stock between stores or post adjustments. Every document and report is scoped to the store you are working in, with weighted average cost calculated from the stock movements.",
    },
    {
      question: "Is there real accounting, or just sales reports?",
      answer:
        "Sales, purchases and stock documents post balanced double-entry lines alongside inventory movements. The accounting area includes a chart of accounts, journals, cash and bank accounts and analysis dimensions, with trial balance and profit reports for any period.",
    },
    {
      question: "Do I need to install anything to use it?",
      answer:
        "No. Mini POS runs in a browser and shares the same account, stores and data as the companion mobile POS app, so you can move between them without re-entering information. There is nothing to install on the counter machine.",
    },
    {
      question: "Can a small shop use Mini POS?",
      answer:
        "Yes. The Standard plan is designed for a small team on a shared setup, and pricing is per user rather than per branch. You can start with one counter and add users or stores as the business grows.",
    },
    {
      question: "Is Mini POS inventory management software?",
      answer:
        "Yes. Inventory is built into the same workspace: item prices, groups, units, stock levels per store, transfers, adjustments and weighted average cost. Low-stock limits and the inventory report show what is on the shelf without a separate count.",
    },
    {
      question: "Is Mini POS accounting software for small businesses?",
      answer:
        "Yes. Sales, purchases and stock documents post balanced double-entry lines, and the workspace includes a chart of accounts, journals, cash and bank accounts, analysis dimensions, trial balance and profit reports. The Standard plan starts at GH₵50 per user, per month.",
    },
  ],
};

export const schoolManager: ProductItem = {
  slug: "school-manager",
  name: "School Manager",
  metaTitle: "School Management System in Ghana",
  metaDescription:
    "School Manager is a school management system for primary and secondary schools in Ghana — admissions, staff, classes, term fees and receipts in one record.",
  heroTitleLead: "School management system",
  heroTitleAccent: "for Ghanaian schools.",
  overviewTitle: "From admission to the last receipt.",
  overviewDescription:
    "The office and the classroom work from the same records. There is no second spreadsheet to reconcile at the end of the term, and no student file that only one person can find.",
  taglineLead: "Every student. Every fee.",
  taglineAccent: "One clear record.",
  description:
    "School Manager brings admissions, staff, classes, subjects, fees and receipts into a single workspace built for primary and secondary schools. A record is entered once, and the office can trust it all term.",
  url: "https://school.sammedtech.com/",
  docsUrl: "https://school.sammedtech.com/documentation",
  detailPath: "/products/school-manager",
  categoryLabel: "School management",
  category: "BusinessApplication",
  operatingSystem: "Web",
  pricingNote:
    "Term-based billing · Built for primary and secondary schools · Nothing to install",
  roles: [
    {
      name: "Administrator",
      description:
        "Keeps the whole school record in order, from admissions to staff accounts and settings.",
    },
    {
      name: "Bursar / accounts",
      description:
        "Owns the fee cycle: bills raised, receipts issued and corrections recorded with a trail.",
    },
    {
      name: "Teacher",
      description:
        "Works from the class and subject lists and the student register for the classes they handle.",
    },
    {
      name: "Front desk",
      description:
        "Takes new admissions, captures guardian details and helps with receipt enquiries.",
    },
  ],
  audience: [
    "Private basic schools",
    "Junior and senior high schools",
    "School groups with multiple campuses",
    "School bursaries and accounts offices",
  ],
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
    {
      name: "Dashboard",
      description:
        "Students, teachers, staff, classrooms and fee collection at a glance.",
    },
    {
      name: "Students",
      description:
        "Admissions, guardian contacts and a searchable student register.",
    },
    {
      name: "Teachers",
      description:
        "Staff records with subject, teacher code, qualification and contact details.",
    },
    {
      name: "Classes & subjects",
      description:
        "The academic structure of the school, with student counts per class.",
    },
    {
      name: "Billing",
      description:
        "Itemised student bills for tuition, books, transport and other fees, per term.",
    },
    {
      name: "Receipts & reversals",
      description:
        "Payments matched to a student and term, with corrections recorded, not deleted.",
    },
    {
      name: "Promotion & announcements",
      description:
        "End-of-session promotion and announcements for staff and families.",
    },
    {
      name: "Users & settings",
      description:
        "Staff accounts, roles and the school details behind the workspace.",
    },
  ],
  faqs: [
    {
      question: "What is School Manager?",
      answer:
        "School Manager is a school administration system for primary and secondary schools. It keeps admissions, student and guardian records, teachers, classes, subjects, term bills and receipts in one workspace, so the office works from one record instead of several spreadsheets.",
    },
    {
      question: "Does it manage school fees and receipts?",
      answer:
        "Yes. You raise an itemised bill per student and term with tuition, books, transport or other fee lines and an automatic total. Payments are recorded as receipts against the student and term, and mistakes are corrected with a visible reversal instead of deleting history.",
    },
    {
      question: "Is School Manager school fees management software?",
      answer:
        "Yes. It covers the whole fee cycle: itemised term bills per student, automatic totals, receipts matched to the student and term, and reversals that leave a visible trail. The bursar or accounts office can follow every payment from billing to receipt.",
    },
    {
      question: "Can more than one staff member use it?",
      answer:
        "Yes. Each staff member signs in with their own account under the school. Roles such as administrator, bursar, teacher and front desk control which modules they can see and use, and the workspace is scoped to your school.",
    },
    {
      question: "Does it handle end-of-term promotion?",
      answer:
        "Yes. At the end of a session you can promote students to their next class, and publish announcements so staff and families stay informed. The student record, class history and fee records stay attached to the school.",
    },
    {
      question: "How does a school get an account?",
      answer:
        "Accounts are created by the school administrator; there is no public sign-up. Open the School Manager sign-in page with the credentials your school provides and you land on your school's dashboard. The documentation covers user, role and store setup.",
    },
    {
      question: "Is it web-based or does it need installing?",
      answer:
        "School Manager runs in the browser. There is nothing to install on office computers — you need a modern browser, an internet connection and the account your school gives you.",
    },
  ],
};

export const products: ProductItem[] = [miniPos, schoolManager];
