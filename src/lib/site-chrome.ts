// Server-side helper that gives detail pages (blogs/[slug], services/[slug])
// the shared site chrome data: navbar links + footer/site config.
// DB is preferred; defaults keep pages fully rendered even when the DB is
// unreachable — matching the homepage's auto-seeded values.

import { db } from "@/lib/db";
import type { NavLinkData, SiteConfigData } from "@/lib/types";

// 60s TTL cache for getChromeData — module-level, per serverless instance.
let chromeCache: {
  data: { siteConfig: SiteConfigData; navLinks: NavLinkData[] };
  ts: number;
} | null = null;
const CHROME_TTL_MS = 60_000;

const FALLBACK_NAV_LINKS: NavLinkData[] = [
  { id: "nav-home", label: "Home", href: "#home", order: 0, active: true },
  { id: "nav-about", label: "About", href: "#about", order: 1, active: true },
  { id: "nav-services", label: "Services", href: "#services", order: 2, active: true },
  { id: "nav-pillars", label: "Pillars", href: "#pillars", order: 3, active: true },
  { id: "nav-industries", label: "Industries", href: "#industries", order: 4, active: true },
  { id: "nav-blog", label: "Blog", href: "#blog", order: 5, active: true },
  { id: "nav-contact", label: "Contact", href: "#contact", order: 6, active: true },
];

const FALLBACK_SITE_CONFIG: SiteConfigData = {
  id: "site-config-fallback",
  companyName: "Data Analogy",
  tagline: "Turning Enterprise Data Into Scalable Solutions",
  description:
    "Technology services company focused on SAP data migration, software development, and data analytics.",
  heroTitle: "Turning Enterprise Data",
  heroHighlight: "Into Scalable Solutions",
  heroSubtitle:
    "We help organizations manage, migrate, and make sense of their data with secure, maintainable, and scalable technology solutions.",
  heroBadge: "Enterprise Data Solutions",
  heroBackground: "/hero-bg.png",
  stat1Value: "50+",
  stat1Label: "Projects Delivered",
  stat2Value: "99.9%",
  stat2Label: "Data Accuracy",
  stat3Value: "24/7",
  stat3Label: "Support",
  aboutTitle: "Who We Are?",
  aboutText1:
    "Data Analogy is a technology services company focused on helping organizations manage, migrate, and make sense of their data.",
  aboutText2:
    "Our approach is practical, transparent, and driven by real business requirements — not unnecessary complexity.",
  whatWeDoTitle: "What We Do?",
  whatWeDoItems:
    "SAP data migration with validation and data integrity checks|Custom web and software development tailored to business workflows|Data analytics solutions that turn raw data into actionable insights|Data-focused consulting to support scalable system architecture",
  whatWeDoClosing:
    "We design solutions that are secure, maintainable, and built to scale.",
  whyUsTitle: "Why Data Analogy?",
  whyUsSubtitle:
    "We combine deep technical expertise with a practical approach to deliver solutions that work.",
  ctaTitle: "Ready to modernize your data systems?",
  ctaSubtitle:
    "Let's discuss how Data Analogy can help transform your data infrastructure.",
  ctaButtonText: "Talk to Our Experts",
  email: "contact@dataanalogy.com",
  phone: "+1 (555) 123-4567",
  address: "Global — Remote First",
  footerTagline:
    "Turning enterprise data into scalable solutions. SAP Data Migration | Software Development | Data Analytics",
  primaryColor: "cyan",
};

export async function getChromeData(): Promise<{
  siteConfig: SiteConfigData;
  navLinks: NavLinkData[];
}> {
  // 60s in-memory TTL cache: detail pages (blogs/services/industries) all
  // need the same navbar/footer config. Avoids a MongoDB roundtrip per page
  // render; admin edits still land within a minute.
  if (chromeCache && Date.now() - chromeCache.ts < CHROME_TTL_MS) {
    return chromeCache.data;
  }
  try {
    const [config, links] = await Promise.all([
      db.siteConfig.findFirst(),
      db.navLink.findMany({ where: { active: true }, orderBy: { order: "asc" } }),
    ]);
    const data = {
      siteConfig: config
        ? {
            ...config,
            createdAt: config.createdAt?.toISOString?.() ?? "",
            updatedAt: config.updatedAt?.toISOString?.() ?? "",
          }
        : FALLBACK_SITE_CONFIG,
      navLinks: links.length > 0 ? links : FALLBACK_NAV_LINKS,
    };
    chromeCache = { data, ts: Date.now() };
    return data;
  } catch {
    return { siteConfig: FALLBACK_SITE_CONFIG, navLinks: FALLBACK_NAV_LINKS };
  }
}
