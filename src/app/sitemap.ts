import type { MetadataRoute } from "next";
import { db } from "@/lib/db";

const BASE_URL = "https://www.dataanalogy.com";

// Fallbacks keep the sitemap correct even when the DB is unreachable at build
const FALLBACK_BLOG_SLUGS = [
  "sap-data-migration",
  "data-accuracy-over-speed",
  "scalable-saas",
  "data-analytics-decisions",
  "software-architecture-stability",
  "data-validation-sap-migration",
  "system-modernization-mistakes",
  "data-centric-system-design",
  "clean-data-analytics",
  "enterprise-scalability-challenges",
  "automation-data-migration",
  "secure-enterprise-applications",
  "erp-customization-maintainability",
  "data-governance-enterprises",
  "analytics-business-workflows",
  "technical-debt-management",
  "saas-observability",
  "data-integration-challenges",
  "enterprise-documentation",
  "future-ready-enterprise-systems",
];

const SERVICE_SLUGS = [
  "sap-data-migration",
  "mobile-app-dev",
  "web-development",
  "software-dev",
  "data-analytics",
  "tech-consulting",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date();

  let blogUrls: MetadataRoute.Sitemap = FALLBACK_BLOG_SLUGS.map((slug) => ({
    url: `${BASE_URL}/blogs/${slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  try {
    const blogs = await db.blog.findMany({
      where: { published: true },
      select: { slug: true, updatedAt: true },
      orderBy: { date: "desc" },
      take: 200,
    });
    if (blogs.length > 0) {
      blogUrls = blogs.map((b) => ({
        url: `${BASE_URL}/blogs/${b.slug}`,
        lastModified: b.updatedAt,
        changeFrequency: "monthly" as const,
        priority: 0.6,
      }));
    }
  } catch {
    // DB unreachable (e.g. docker build) — fallback list already in place
  }

  return [
    {
      url: BASE_URL,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...SERVICE_SLUGS.map((slug) => ({
      url: `${BASE_URL}/services/${slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...blogUrls,
    {
      url: `${BASE_URL}/privacy-policy`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/terms-of-service`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
