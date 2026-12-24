import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2 } from "lucide-react";
import { db } from "@/lib/db";
import type { BlogData, ServiceData } from "@/lib/types";
import { SERVICE_DETAILS, getServiceDetailKey } from "@/lib/service-details";
import { BLOG_META } from "@/lib/blog-meta";
import { slugify } from "@/lib/slug";
import { getIcon, type LucideIcon } from "@/lib/icons";
import { getChromeData } from "@/lib/site-chrome";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";

const SITE_URL = "https://www.dataanalogy.com";

// ISR: all known service pages are prerendered at build and served from the
// CDN edge, revalidated in the background every 5 min. Slugs created later
// via admin still render on demand and are then cached.
export const revalidate = 300;

export async function generateStaticParams() {
  return Object.keys(SERVICE_DETAILS).map((slug) => ({ slug }));
}

async function getServices(): Promise<ServiceData[]> {
  try {
    const services = await db.service.findMany({
      where: { active: true },
      orderBy: { order: "asc" },
    });
    return services.map((s) => ({
      ...s,
      createdAt: s.createdAt.toISOString(),
      updatedAt: s.updatedAt.toISOString(),
    }));
  } catch {
    return [];
  }
}

async function getService(slug: string): Promise<ServiceData | null> {
  const services = await getServices();
  return services.find((s) => slugify(s.title) === slug) ?? null;
}

// Blog categories worth surfacing on each service detail page.
const SERVICE_BLOG_CATEGORIES: Record<string, string[]> = {
  "sap-data-migration": ["SAP & Data", "Enterprise Systems"],
  "mobile-app-dev": ["Mobile Engineering"],
  "web-development": ["Web Engineering"],
  "software-dev": ["Software Engineering", "SaaS Engineering"],
  "data-analytics": ["Data Analytics", "Enterprise Systems"],
  "tech-consulting": ["Enterprise Systems", "Software Engineering"],
  "game-development": ["Game Development"],
};

/** DB blogs + static BLOG_META candidates, merged and de-duplicated by slug. */
async function blogCandidates(): Promise<BlogData[]> {
  const out: BlogData[] = [];
  const seen = new Set<string>();
  try {
    const rows = await db.blog.findMany({
      where: { published: true },
      orderBy: { date: "desc" },
      take: 12,
    });
    for (const b of rows) {
      seen.add(b.slug);
      out.push({
        ...b,
        date: b.date.toISOString(),
        createdAt: b.createdAt.toISOString(),
        updatedAt: b.updatedAt.toISOString(),
      });
    }
  } catch {
    // DB unreachable — static candidates keep the section populated
  }
  for (const [s, meta] of Object.entries(BLOG_META)) {
    if (seen.has(s) || !BLOG_META[s]) continue;
    out.push({
      id: `static-${s}`,
      slug: s,
      title: meta.title,
      excerpt: meta.excerpt,
      content: "",
      category: meta.category,
      author: meta.author,
      date: meta.date,
      image: meta.image,
      published: true,
    });
  }
  return out.sort((a, b) => b.date.localeCompare(a.date));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = await getService(slug);
  if (!service) return { title: "Services | Data Analogy" };
  return {
    title: `${service.title.trim()} Services | Data Analogy`,
    description: service.desc,
    alternates: { canonical: `/services/${slug}` },
    openGraph: {
      title: `${service.title.trim()} Services | Data Analogy`,
      description: service.desc,
      url: `${SITE_URL}/services/${slug}`,
      images: [
        {
          url: `${SITE_URL}/og-image.png`,
          width: 1200,
          height: 630,
          alt: `${service.title.trim()} Services — Data Analogy`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${service.title.trim()} Services | Data Analogy`,
      description: service.desc,
      images: [`${SITE_URL}/og-image.png`],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = await getService(slug);
  if (!service) notFound();

  const { siteConfig, navLinks } = await getChromeData();

  // Robust detail lookup — exact slug first, then keyword matching on the
  // service title, so admin-renamed services still get full detail content.
  const detailKey = getServiceDetailKey(slug, service.title);
  const detail = detailKey ? SERVICE_DETAILS[detailKey] : undefined;
  const Icon: LucideIcon = getIcon(service.icon);
  const others = (await getServices())
    .filter((s) => slugify(s.title) !== slug)
    .slice(0, 5);

  // Related insights: blogs mapped to this service's categories
  const cats = detailKey ? (SERVICE_BLOG_CATEGORIES[detailKey] ?? []) : [];
  const pool = await blogCandidates();
  const inCats = pool.filter((b) => cats.includes(b.category));
  const rest = pool.filter((b) => !cats.includes(b.category));
  const insights = [...inCats, ...rest].slice(0, 3);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: `${service.title.trim()} — Data Analogy`,
      description: service.desc,
      provider: { "@type": "Organization", name: "Data Analogy", url: SITE_URL },
      url: `${SITE_URL}/services/${slug}`,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/#services` },
        {
          "@type": "ListItem",
          position: 3,
          name: service.title.trim(),
          item: `${SITE_URL}/services/${slug}`,
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Navbar navLinks={navLinks} companyName={siteConfig.companyName} linkPrefix="/" />

      <main className="flex-1">
        {/* hero band */}
        <div className="bg-[#071629] pt-24 lg:pt-28 pb-14">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <Link
              href="/#services"
              className="inline-flex items-center gap-2 text-white/70 hover:text-white text-sm font-medium mb-8 transition-colors"
            >
              <ArrowLeft size={16} /> Back to Services
            </Link>
            <div className="flex items-center gap-4 mb-5">
              <div className="w-14 h-14 rounded-2xl bg-cyan-600/20 border border-cyan-400/30 flex items-center justify-center">
                <Icon className="text-cyan-400" size={28} />
              </div>
              <p className="text-cyan-400 font-semibold tracking-wide text-sm uppercase">
                Our Services
              </p>
            </div>
            <h1 className="text-[40px] lg:text-[56px] font-bold text-white leading-tight mb-4">
              {service.title.trim()}
            </h1>
            <p className="text-lg sm:text-xl text-white/75 max-w-3xl leading-relaxed">
              {detail?.tagline ?? service.desc}
            </p>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14">
          {/* overview */}
          <div className="space-y-5 mb-14">
            {(detail?.overview ?? [service.desc]).map((p, i) => (
              <p key={i} className="text-gray-700 leading-relaxed text-[1.08rem]">
                {p}
              </p>
            ))}
          </div>

          {/* offerings */}
          <h2 className="text-[28px] sm:text-[32px] lg:text-[40px] font-bold text-gray-900 mb-8">
            What We Deliver
          </h2>
          <div className="grid sm:grid-cols-2 gap-5 mb-14">
            {(detail?.offerings ?? []).map((o) => (
              <div
                key={o.title}
                className="rounded-2xl border border-gray-200 bg-gray-50 p-6 hover:border-cyan-300 hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-2.5 mb-2">
                  <CheckCircle2 size={18} className="text-cyan-600 shrink-0" />
                  <h3 className="font-bold text-gray-900">{o.title}</h3>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">{o.desc}</p>
              </div>
            ))}
          </div>

          {/* process */}
          {detail && (
            <>
              <h2 className="text-[28px] sm:text-[32px] lg:text-[40px] font-bold text-gray-900 mb-8">
                How We Work
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
                {detail.process.map((p, i) => (
                  <div key={p.step} className="relative rounded-2xl bg-[#071629] p-6 text-white overflow-hidden">
                    <span className="absolute -top-3 -right-1 text-[5rem] font-black text-white/10 leading-none select-none">
                      {i + 1}
                    </span>
                    <p className="text-cyan-400 font-bold mb-2 relative">{p.step}</p>
                    <p className="text-white/75 text-sm leading-relaxed relative">{p.desc}</p>
                  </div>
                ))}
              </div>

              {/* benefits */}
              <h2 className="text-[28px] sm:text-[32px] lg:text-[40px] font-bold text-gray-900 mb-6">
                Why Enterprises Choose Us
              </h2>
              <ul className="mb-14 space-y-3.5">
                {detail.benefits.map((b) => (
                  <li key={b} className="flex gap-3 text-gray-700 text-[1.02rem] leading-relaxed">
                    <CheckCircle2 size={20} className="text-cyan-600 shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </>
          )}

          {/* related insights */}
          {insights.length > 0 && (
            <div className="mb-14">
              <div className="flex items-center gap-3 mb-2">
                <BookOpen size={20} className="text-cyan-600" />
                <h2 className="text-[28px] sm:text-[32px] lg:text-[40px] font-bold text-gray-900">
                  Related Insights
                </h2>
              </div>
              <p className="text-gray-500 mb-7">
                Deep dives from our team on this service.
              </p>
              <div className="grid sm:grid-cols-3 gap-6">
                {insights.map((b) => (
                  <Link
                    key={b.id}
                    href={`/blogs/${b.slug}`}
                    className="group rounded-2xl overflow-hidden bg-white border border-gray-200 shadow-sm hover:shadow-lg transition-all"
                  >
                    <div
                      className="h-32 bg-cover bg-center"
                      style={{ backgroundImage: `url(${b.image})` }}
                    />
                    <div className="p-5">
                      <p className="text-xs text-cyan-700 font-semibold mb-1.5">{b.category}</p>
                      <h3 className="font-bold text-gray-900 leading-snug group-hover:text-cyan-700 transition-colors line-clamp-2">
                        {b.title}
                      </h3>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* CTA */}
          <div className="rounded-2xl bg-[#071629] p-8 sm:p-10 text-center">
            <h3 className="text-white text-2xl font-bold mb-3">
              Discuss your {service.title.trim().toLowerCase()} project
            </h3>
            <p className="text-white/70 mb-7 max-w-xl mx-auto">
              Tell us about your goals and constraints — we&apos;ll respond with a
              practical approach, honest timelines, and a clear estimate.
            </p>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 bg-cyan-600 hover:bg-cyan-700 text-white font-medium rounded-full px-7 py-3 transition-colors"
            >
              Get in Touch <ArrowRight size={16} />
            </Link>
          </div>

          {/* other services */}
          {others.length > 0 && (
            <div className="mt-14">
              <h2 className="text-xl font-bold text-gray-900 mb-5">Explore Other Services</h2>
              <div className="flex flex-wrap gap-3">
                {others.map((s) => (
                  <Link
                    key={s.id}
                    href={`/services/${slugify(s.title)}`}
                    className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-5 py-2.5 text-sm font-medium text-gray-700 hover:border-cyan-400 hover:text-cyan-700 hover:shadow-sm transition-all"
                  >
                    {s.title.trim()} <ArrowRight size={14} />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer siteConfig={siteConfig} />
    </div>
  );
}
