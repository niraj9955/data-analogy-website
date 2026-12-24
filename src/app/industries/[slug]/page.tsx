import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2 } from "lucide-react";
import { db } from "@/lib/db";
import type { BlogData, IndustryData } from "@/lib/types";
import {
  INDUSTRY_DETAILS,
  getIndustryDetailKey,
  FALLBACK_INDUSTRIES,
} from "@/lib/industry-details";
import { BLOG_META } from "@/lib/blog-meta";
import { slugify } from "@/lib/slug";
import { getIcon, type LucideIcon } from "@/lib/icons";
import { getChromeData } from "@/lib/site-chrome";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";

const SITE_URL = "https://www.dataanalogy.com";

// ISR: all known industry detail pages are prerendered at build and served
// from the CDN edge, revalidated in the background every 5 min.
export const revalidate = 300;

export async function generateStaticParams() {
  return Object.keys(INDUSTRY_DETAILS).map((slug) => ({ slug }));
}

function toIndustry(name: string, icon: string, desc: string, image: string, order: number): IndustryData {
  return {
    id: `fallback-${slugify(name)}`,
    name,
    icon,
    desc,
    image,
    order,
    active: true,
  };
}

async function getIndustries(): Promise<IndustryData[]> {
  try {
    const industries = await db.industry.findMany({
      where: { active: true },
      orderBy: { order: "asc" },
    });
    if (industries.length > 0) {
      return industries.map((i) => ({
        ...i,
        createdAt: i.createdAt.toISOString(),
        updatedAt: i.updatedAt.toISOString(),
      }));
    }
  } catch {
    // DB unreachable — static fallback keeps pages working
  }
  return FALLBACK_INDUSTRIES.map((i, idx) => toIndustry(i.name, i.icon, i.desc, i.image, idx));
}

async function getIndustry(slug: string): Promise<IndustryData | null> {
  const industries = await getIndustries();
  return industries.find((i) => slugify(i.name) === slug) ?? null;
}

// Blog categories worth surfacing on each industry detail page.
const INDUSTRY_BLOG_CATEGORIES: Record<string, string[]> = {
  manufacturing: ["Enterprise Systems", "Data Analytics"],
  "school-learning-apps": ["Mobile Engineering", "Software Engineering"],
  "erp-modules": ["SAP & Data", "Enterprise Systems"],
  "online-kpo-platforms": ["Enterprise Systems", "Data Analytics"],
  "courier-logistics": ["Enterprise Systems", "Data Analytics"],
  medical: ["Software Engineering", "Enterprise Systems"],
  "medical-industry-erp": ["Enterprise Systems", "SAP & Data"],
  "online-delivery": ["Mobile Engineering", "Web Engineering"],
  "e-commerce": ["Web Engineering", "Data Analytics"],
  "education-portals": ["Web Engineering", "Software Engineering"],
  "job-portals": ["Web Engineering", "Software Engineering"],
  "multi-service-platforms": ["Mobile Engineering", "SaaS Engineering"],
  "professional-websites": ["Web Engineering"],
  "online-dating": ["Mobile Engineering", "Software Engineering"],
  "local-listing": ["Web Engineering", "Mobile Engineering"],
  "saas-system": ["SaaS Engineering", "Software Engineering"],
  "community-platforms": ["Software Engineering", "Web Engineering"],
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
  const industry = await getIndustry(slug);
  if (!industry) return { title: "Industries | Data Analogy" };
  return {
    title: `${industry.name.trim()} Industry Solutions | Data Analogy`,
    description: industry.desc,
    alternates: { canonical: `/industries/${slug}` },
    openGraph: {
      title: `${industry.name.trim()} Industry Solutions | Data Analogy`,
      description: industry.desc,
      url: `${SITE_URL}/industries/${slug}`,
      images: [{ url: industry.image, width: 1200, height: 630, alt: `${industry.name.trim()} — Data Analogy` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${industry.name.trim()} Industry Solutions | Data Analogy`,
      description: industry.desc,
      images: [industry.image],
    },
  };
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = await getIndustry(slug);
  if (!industry) notFound();

  const { siteConfig, navLinks } = await getChromeData();

  // Robust detail lookup — exact slug first, then keyword matching on the
  // industry name, so admin-renamed industries still get full detail content.
  const detailKey = getIndustryDetailKey(slug, industry.name);
  const detail = detailKey ? INDUSTRY_DETAILS[detailKey] : undefined;
  const Icon: LucideIcon = getIcon(industry.icon);
  const others = (await getIndustries())
    .filter((i) => slugify(i.name) !== slug)
    .slice(0, 8);

  // Related insights: blogs mapped to this industry's categories
  const cats = detailKey ? (INDUSTRY_BLOG_CATEGORIES[detailKey] ?? []) : [];
  const pool = await blogCandidates();
  const inCats = pool.filter((b) => cats.includes(b.category));
  const rest = pool.filter((b) => !cats.includes(b.category));
  const insights = [...inCats, ...rest].slice(0, 3);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: `${industry.name.trim()} Industry Solutions — Data Analogy`,
      description: industry.desc,
      url: `${SITE_URL}/industries/${slug}`,
      isPartOf: { "@type": "WebSite", name: "Data Analogy", url: SITE_URL },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Industries", item: `${SITE_URL}/#industries` },
        {
          "@type": "ListItem",
          position: 3,
          name: industry.name.trim(),
          item: `${SITE_URL}/industries/${slug}`,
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
        {/* hero band with industry image */}
        <div className="relative bg-[#071629] pt-24 lg:pt-28 pb-14 overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-30"
            style={{ backgroundImage: `url(${industry.image})` }}
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071629] via-[#071629]/80 to-[#071629]/40" aria-hidden="true" />
          <div className="relative max-w-5xl mx-auto px-4 sm:px-6">
            <Link
              href="/#industries"
              className="inline-flex items-center gap-2 text-white/70 hover:text-white text-sm font-medium mb-8 transition-colors"
            >
              <ArrowLeft size={16} /> Back to Industries
            </Link>
            <div className="flex items-center gap-4 mb-5">
              <div className="w-14 h-14 rounded-2xl bg-cyan-600/20 border border-cyan-400/30 flex items-center justify-center">
                <Icon className="text-cyan-400" size={28} />
              </div>
              <p className="text-cyan-400 font-semibold tracking-wide text-sm uppercase">
                Industry Expertise
              </p>
            </div>
            <h1 className="text-[40px] lg:text-[56px] font-bold text-white leading-tight mb-4">
              {industry.name.trim()}
            </h1>
            <p className="text-lg sm:text-xl text-white/75 max-w-3xl leading-relaxed">
              {detail?.tagline ?? industry.desc}
            </p>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14">
          {/* overview */}
          <div className="space-y-5 mb-14">
            {(detail?.overview ?? [industry.desc]).map((p, i) => (
              <p key={i} className="text-gray-700 leading-relaxed text-[1.08rem]">
                {p}
              </p>
            ))}
          </div>

          {/* offerings */}
          <h2 className="text-[28px] sm:text-[32px] lg:text-[40px] font-bold text-gray-900 mb-8">
            What We Build for {industry.name.trim()}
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
                How We Deliver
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
                Why Teams Choose Us for {industry.name.trim()}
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
                Deep dives from our team relevant to this industry.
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
              Building for the {industry.name.trim().toLowerCase()}? Let&apos;s talk.
            </h3>
            <p className="text-white/70 mb-7 max-w-xl mx-auto">
              Share your goals and constraints — we&apos;ll respond with a practical
              approach, honest timelines, and a clear estimate.
            </p>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 bg-cyan-600 hover:bg-cyan-700 text-white font-medium rounded-full px-7 py-3 transition-colors"
            >
              Get in Touch <ArrowRight size={16} />
            </Link>
          </div>

          {/* other industries */}
          {others.length > 0 && (
            <div className="mt-14">
              <h2 className="text-xl font-bold text-gray-900 mb-5">Explore Other Industries</h2>
              <div className="flex flex-wrap gap-3">
                {others.map((i) => (
                  <Link
                    key={i.id}
                    href={`/industries/${slugify(i.name)}`}
                    className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-5 py-2.5 text-sm font-medium text-gray-700 hover:border-cyan-400 hover:text-cyan-700 hover:shadow-sm transition-all"
                  >
                    {i.name.trim()} <ArrowRight size={14} />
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
