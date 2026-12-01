export type CaseStudy = {
  slug: string;
  appSlug: string;
  headline: string;
  challenge: string;
  built: string;
  result: string;
  focus: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "waec-past-questions",
    appSlug: "waec-past-questions",
    headline: "Exam preparation that works without data",
    challenge:
      "Students preparing for WASSCE and BECE often rely on printed past questions that are expensive, incomplete or out of date. Many also study without reliable internet access, so a web-only study tool would leave them behind.",
    built:
      "We built an offline-first Android app with a searchable question bank, subject and year filters, timed practice, instant scoring and step-by-step solutions. Questions can be downloaded once and studied anywhere.",
    result:
      "More than 100,000 downloads and 386 reviews on Google Play, with students using it across Ghana. It remains our flagship product and the base for the 2025 WASSCE release.",
    focus: ["Offline study", "Question bank", "Instant scoring"],
  },
  {
    slug: "my-storekeeper",
    appSlug: "my-storekeeper",
    headline: "A mobile record book for small shops",
    challenge:
      "Small shops often track stock and credit in notebooks. That makes it hard to know what is selling, what is running low, or who still owes money — and impossible to produce a reliable report when the owner needs one.",
    built:
      "We built an inventory and sales app with stock alerts, sales and credit records, customer profiles, user roles and reports. It is designed for a phone on a shop counter, not a desktop in a back office.",
    result:
      "Live on Google Play for shop owners who need a simple, mobile-first record system. The product roadmap adds receipts, promotions and accounting integrations.",
    focus: ["Inventory", "Sales & credit", "Reports"],
  },
  {
    slug: "wassce-2025",
    appSlug: "wassce-2025",
    headline: "Focused revision for the 2025 exam season",
    challenge:
      "Candidates need the latest question sets, not last year's photocopies. The goal was a lightweight revision tool that gets students straight into practice without a long onboarding flow.",
    built:
      "A focused 2025 WASSCE question bank with answer checking and a simple reading flow, built for quick sessions on an affordable Android phone.",
    result:
      "More than 10,000 downloads since release, with a 4.1 rating on Google Play.",
    focus: ["2025 syllabus", "Quick revision", "Low-data use"],
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}
