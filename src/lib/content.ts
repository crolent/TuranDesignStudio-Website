/**
 * ============================================================
 *  SITE COPY — single source of truth
 * ============================================================
 *  Edit all visible text here. Components read from this file
 *  so copy changes never require touching component logic.
 *
 *  BRAND RULES (STRICT):
 *  - Brand name shown everywhere: "Turan Design Studio"
 *  - Legal name "Turan Empire LLC" appears ONLY in the footer.
 *  - NO PRICES anywhere.
 * ============================================================
 */

export const BRAND = {
  name: "Turan Design Studio",
  legalName: "Turan Empire LLC",
  year: 2026,
};

export const NAV = {
  links: [
    { label: "What we do", href: "#what-we-do" },
    { label: "Approach", href: "#approach" },
    { label: "Free report", href: "#free-report" },
  ],
  cta: { label: "Get free report", href: "#free-report" },
};

export const HERO = {
  // These three phrases are final — edit here to change the typewriter loop.
  phrases: ["We grow companies.", "We build systems.", "We engineer growth."],
  subline: "Custom growth systems, built for one business — yours.",
};

export const WHAT_WE_DO = {
  eyebrow: "What we do",
  lead: "Six systems. One outcome — growth.",
  services: [
    "Websites",
    "CRM",
    "Email Marketing / SMS Marketing",
    "Review Management",
    "SEO",
    "AI Automation",
  ],
};

export const APPROACH = {
  eyebrow: "Approach",
  statements: [
    "We don't sell services. We build the system your business actually needs.",
    "Engineered like a Swiss movement — every part tuned to your niche.",
    "Individually designed. Fully optimized. Always running.",
  ],
  funnel: ["Visibility", "Leads", "Calls & Bookings", "Sales"],
  closing: "One goal: more revenue.",
};

export const REPORT = {
  eyebrow: "Free report",
  headline: "See where your growth is hiding.",
  subline:
    "Get a free analysis of your business — a clear report on exactly what you need and how we'd build it. No cost. No obligation.",
  fields: {
    company: { label: "Official company name", required: true },
    name: { label: "Your name", required: true },
    email: { label: "Email", required: true },
    phone: { label: "Phone", required: true },
    note: { label: "Website or short note", required: false },
  },
  submitLabel: "Request free report",
  successMessage: "Thanks — we'll send your free report shortly.",
};

export const FOOTER = {
  wordmark: "Turan Design Studio",
  copyright: `© ${BRAND.year} ${BRAND.legalName}. All rights reserved.`,
  links: [
    { label: "business@turanempire.org", href: "mailto:business@turanempire.org" },
    { label: "+1 (728) 900-4613", href: "tel:+17289004613" },
  ],
};
