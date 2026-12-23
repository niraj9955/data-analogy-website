import type { MetadataRoute } from "next";
import { db } from "@/lib/db";
import { BLOG_META } from "@/lib/blog-meta";
import { FALLBACK_INDUSTRIES } from "@/lib/industry-details";
import { slugify } from "@/lib/slug";

const BASE_URL = "https://www.dataanalogy.com";

// Fallback keeps the sitemap correct even when the DB is unreachable at build
const FALLBACK_SERVICE_SLUGS = [
  "sap-data-migration",
  "mobile-app-dev",
  "web-development",
  "software-dev",
  "data-analytics",
  "tech-consulting",
];

// Industry detail pages — DB-driven when possible, static fallback otherwise
const FALLBACK_INDUSTRY_SLUGS = FALLBACK_INDUSTRIES.map((i) => slugify(i.name));

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date();

  // ── Blogs: every static article slug ∪ DB blog slugs ──────────────────────
  // The union guarantees all written articles are listed even when the DB
  // (older seed snapshot) is missing some of them.
  const blogSlugs = new Set(Object.keys(BLOG_META));
  try {
    const blogs = await db.blog.findMany({
      where: { published: true },
      select: { slug: true },
      orderBy: { date: "desc" },
      take: 200,
    });
    for (const b of blogs) blogSlugs.add(b.slug);
  } catch {
    // DB unreachable — static slugs already in place
  }

  const blogUrls: MetadataRoute.Sitemap = [...blogSlugs].map((slug) => ({
    url: `${BASE_URL}/blogs/${slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  // ── Industries: slugs from the LIVE industry names (admin can rename them),
  // falling back to the static list when the DB is unreachable ────────────────
  let industryUrls: MetadataRoute.Sitemap = FALLBACK_INDUSTRY_SLUGS.filter(Boolean).map((slug) => ({
    url: `${BASE_URL}/industries/${slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.7,
  }));
  try {
    const industries = await db.industry.findMany({
      where: { active: true },
      select: { name: true },
    });
    const indSlugs = [
      ...new Set(industries.map((i) => slugify(i.name)).filter(Boolean)),
    ];
    if (indSlugs.length > 0) {
      industryUrls = indSlugs.map((slug) => ({
        url: `${BASE_URL}/industries/${slug}`,
        lastModified,
        changeFrequency: "monthly",
        priority: 0.7,
      }));
    }
  } catch {
    // DB unreachable — fallback list already in place
  }

  // ── Services: slugs from the LIVE service titles (admin can rename them),
  // falling back to the static list when the DB is unreachable ────────────────
  let serviceUrls: MetadataRoute.Sitemap = FALLBACK_SERVICE_SLUGS.map((slug) => ({
    url: `${BASE_URL}/services/${slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }));
  try {
    const services = await db.service.findMany({
      where: { active: true },
      select: { title: true },
    });
    const slugs = [
      ...new Set(services.map((s) => slugify(s.title)).filter(Boolean)),
    ];
    if (slugs.length > 0) {
      serviceUrls = slugs.map((slug) => ({
        url: `${BASE_URL}/services/${slug}`,
        lastModified,
        changeFrequency: "monthly",
        priority: 0.8,
      }));
    }
  } catch {
    // DB unreachable — fallback list already in place
  }

  return [
    {
      url: BASE_URL,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...serviceUrls,
    ...industryUrls,
    {
      url: `${BASE_URL}/blogs`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.7,
    },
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
