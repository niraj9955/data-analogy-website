import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { BLOG_META } from "@/lib/blog-meta";
import { BLOG_ARTICLES } from "@/lib/blog-articles";
import { getChromeData } from "@/lib/site-chrome";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";

const SITE_URL = "https://www.dataanalogy.com";

// ISR: prerendered from static BLOG_META at build, revalidated in the
// background every 5 min — served from the CDN edge instead of invoking
// a serverless function on every request.
export const revalidate = 300;

export const metadata: Metadata = {
  title: "Blog & Insights | Data Analogy",
  description:
    "Practical writing from the Data Analogy team on SAP data migration, data analytics, software engineering, and building enterprise systems that hold up in production.",
  alternates: { canonical: "/blogs" },
  openGraph: {
    title: "Blog & Insights | Data Analogy",
    description:
      "Practical writing on SAP data migration, analytics, and enterprise engineering — from real projects.",
    url: `${SITE_URL}/blogs`,
    images: [{ url: `${SITE_URL}/og-image.png`, width: 1200, height: 630, alt: "Data Analogy Blog & Insights" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog & Insights | Data Analogy",
    images: [`${SITE_URL}/og-image.png`],
  },
};

export default async function BlogIndexPage() {
  const { siteConfig, navLinks } = await getChromeData();

  const posts = Object.entries(BLOG_META)
    .sort((a, b) => b[1].date.localeCompare(a[1].date))
    .map(([slug, meta]) => ({ slug, ...meta, hasArticle: Boolean(BLOG_ARTICLES[slug]) }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Blog & Insights — Data Analogy",
    url: `${SITE_URL}/blogs`,
    publisher: { "@type": "Organization", name: "Data Analogy", url: SITE_URL },
    itemListElement: posts.slice(0, 30).map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: p.title,
      url: `${SITE_URL}/blogs/${p.slug}`,
    })),
  };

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
            <div className="mb-8">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-white/70 hover:text-white text-sm font-medium transition-colors"
              >
                <span aria-hidden>&larr;</span> Back to Home
              </Link>
            </div>
            <Badge className="bg-cyan-600 text-white mb-4 uppercase tracking-[0.14em]">
              Insights
            </Badge>
            <h1 className="text-[40px] lg:text-[56px] font-bold text-white leading-tight mb-4">
              Blogs &amp; Insights
            </h1>
            <p className="text-lg sm:text-xl text-white/75 max-w-3xl leading-relaxed">
              Everything we have learned shipping SAP migrations, analytics platforms, and
              enterprise software — written by the team that does the work.
            </p>
          </div>
        </div>

        {/* article grid */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14">
          <div className="grid sm:grid-cols-2 gap-6">
            {posts.map((p) => (
              <Link
                key={p.slug}
                href={`/blogs/${p.slug}`}
                className="group rounded-2xl overflow-hidden bg-white border border-gray-200 shadow-sm hover:shadow-lg transition-all"
              >
                <div
                  className="h-40 bg-cover bg-center"
                  style={{ backgroundImage: `url(${p.image})` }}
                  role="img"
                  aria-label={p.title}
                />
                <div className="p-5">
                  <div className="flex items-center gap-3 mb-2">
                    <p className="text-xs text-cyan-700 font-semibold">{p.category}</p>
                    <span className="text-xs text-gray-400 inline-flex items-center gap-1">
                      <CalendarDays size={12} />
                      {new Date(p.date).toLocaleDateString("en-US", {
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                  <h2 className="font-bold text-gray-900 leading-snug group-hover:text-cyan-700 transition-colors line-clamp-2 mb-2">
                    {p.title}
                  </h2>
                  <p className="text-gray-600 text-sm leading-relaxed line-clamp-2 mb-3">
                    {p.excerpt}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan-700">
                    Read article <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <Footer siteConfig={siteConfig} />
    </div>
  );
}
