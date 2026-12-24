import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CalendarDays, Clock, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { db } from "@/lib/db";
import type { BlogData } from "@/lib/types";
import { BLOG_ARTICLES, type ArticleSection } from "@/lib/blog-articles";
import { BLOG_META } from "@/lib/blog-meta";
import { BLOG_FAQS, BLOG_FURTHER_LINKS } from "@/lib/blog-faqs";
import { BLOGS_SEED } from "@/lib/init-data";
import { getChromeData } from "@/lib/site-chrome";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";

const SITE_URL = "https://www.dataanalogy.com";

// ISR: every statically-known blog is prerendered at build and served from
// the CDN edge; background revalidation every 5 min picks up admin edits.
// DB-only slugs (created via admin later) still render on demand and are
// cached after the first request.
export const revalidate = 300;

export async function generateStaticParams() {
  const slugs = new Set<string>(Object.keys(BLOG_META));
  for (const b of BLOGS_SEED) slugs.add(b.slug);
  return [...slugs].map((slug) => ({ slug }));
}

async function getBlog(slug: string): Promise<BlogData | null> {
  try {
    const blog = await db.blog.findUnique({ where: { slug } });
    if (!blog || !blog.published) return null;
    return {
      ...blog,
      date: blog.date.toISOString(),
      createdAt: blog.createdAt.toISOString(),
      updatedAt: blog.updatedAt.toISOString(),
    };
  } catch {
    return null;
  }
}

/**
 * Static fallback: when the DB has no row for this slug (older production
 * seeds, fresh environments), the article still renders from the local
 * article files + static metadata — so no written blog ever 404s.
 */
function staticBlog(slug: string): BlogData | null {
  const meta = BLOG_META[slug];
  const article = BLOG_ARTICLES[slug];
  if (!meta || !article) return null;
  const content = article.sections
    .flatMap((s) => [...(s.paragraphs ?? []), ...(s.bullets ?? [])])
    .join("\n\n");
  return {
    id: `static-${slug}`,
    slug,
    title: meta.title,
    excerpt: meta.excerpt,
    content,
    category: meta.category,
    author: meta.author,
    date: meta.date,
    image: meta.image,
    published: true,
  };
}

async function getRelated(slug: string, category: string): Promise<BlogData[]> {
  const candidates: BlogData[] = [];
  const seen = new Set<string>();

  // DB posts first (real, published, freshest)
  try {
    const rows = await db.blog.findMany({
      where: { published: true },
      orderBy: { date: "desc" },
      take: 12,
    });
    for (const b of rows) {
      if (b.slug === slug) continue;
      seen.add(b.slug);
      candidates.push({
        ...b,
        date: b.date.toISOString(),
        createdAt: b.createdAt.toISOString(),
        updatedAt: b.updatedAt.toISOString(),
      });
    }
  } catch {
    // DB unreachable — static candidates below still fill the section
  }

  // Static candidates from BLOG_META (skip slugs already covered by the DB)
  for (const [s, meta] of Object.entries(BLOG_META)) {
    if (s === slug || seen.has(s)) continue;
    if (!BLOG_ARTICLES[s]) continue;
    candidates.push({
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

  const same = candidates.filter((b) => b.category === category);
  const others = candidates.filter((b) => b.category !== category);
  return [...same, ...others].slice(0, 3);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const blog = (await getBlog(slug)) ?? staticBlog(slug);
  if (!blog) return { title: "Blog | Data Analogy" };
  const ogImage = blog.image
    ? blog.image.startsWith("http")
      ? blog.image
      : `${SITE_URL}${blog.image}`
    : `${SITE_URL}/og-image.png`;
  return {
    title: `${blog.title} | Data Analogy`,
    description: blog.excerpt,
    alternates: { canonical: `/blogs/${slug}` },
    openGraph: {
      title: blog.title,
      description: blog.excerpt,
      type: "article",
      publishedTime: blog.date,
      url: `${SITE_URL}/blogs/${slug}`,
      images: [{ url: ogImage, width: 1200, height: 630, alt: blog.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: blog.title,
      description: blog.excerpt,
      images: [ogImage],
    },
  };
}

function readingMinutes(text: string): number {
  return Math.max(2, Math.round(text.split(/\s+/).length / 200));
}

function RichSection({ section }: { section: ArticleSection }) {
  return (
    <div className="mb-8">
      {section.heading && (
        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">{section.heading}</h2>
      )}
      {section.paragraphs?.map((p, i) => (
        <p key={i} className="text-gray-700 leading-relaxed text-[1.05rem] mb-4">
          {p}
        </p>
      ))}
      {section.bullets && (
        <ul className="my-4 space-y-3">
          {section.bullets.map((b, i) => (
            <li key={i} className="flex gap-3 text-gray-700 leading-relaxed">
              <span className="mt-2 w-2 h-2 rounded-full bg-cyan-500 shrink-0" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const blog = (await getBlog(slug)) ?? staticBlog(slug);
  if (!blog) notFound();

  const { siteConfig, navLinks } = await getChromeData();
  const article = BLOG_ARTICLES[slug];
  const plainBody =
    article?.sections
      .flatMap((s) => [...(s.paragraphs ?? []), ...(s.bullets ?? [])])
      .join(" ") ?? blog.content;
  const minutes = readingMinutes(plainBody || blog.excerpt);
  const related = await getRelated(slug, blog.category);
  const faqs = BLOG_FAQS[slug] ?? [];
  const furtherLinks = BLOG_FURTHER_LINKS[slug] ?? [];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: blog.title,
      description: blog.excerpt,
      image: `${SITE_URL}${blog.image}`,
      author: { "@type": "Organization", name: "Data Analogy", url: SITE_URL },
      publisher: {
        "@type": "Organization",
        name: "Data Analogy",
        logo: { "@type": "ImageObject", url: `${SITE_URL}/icon-512.png` },
      },
      datePublished: blog.date,
      dateModified: blog.date,
      mainEntityOfPage: `${SITE_URL}/blogs/${slug}`,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Blogs", item: `${SITE_URL}/blogs` },
        { "@type": "ListItem", position: 3, name: blog.title, item: `${SITE_URL}/blogs/${slug}` },
      ],
    },
    ...(faqs.length > 0
      ? [
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          },
        ]
      : []),
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Navbar navLinks={navLinks} companyName={siteConfig.companyName} linkPrefix="/" />

      <main className="flex-1">
        {/* header band */}
        <div className="bg-[#071629] pt-24 lg:pt-28 pb-10">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <Link
              href="/blogs"
              className="flex w-fit items-center gap-2 text-white/70 hover:text-white text-sm font-medium mb-6 transition-colors"
            >
              <ArrowLeft size={16} /> Back to Blogs
            </Link>
            <Badge className="bg-cyan-600 text-white mb-4 uppercase tracking-[0.14em]">{blog.category}</Badge>
            <h1 className="text-[40px] lg:text-[56px] font-bold text-white leading-tight mb-6">
              {blog.title}
            </h1>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/60">
              <span className="inline-flex items-center gap-2">
                <User size={15} /> {blog.author}
              </span>
              <span className="inline-flex items-center gap-2">
                <CalendarDays size={15} />
                {new Date(blog.date).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock size={15} /> {minutes} min read
              </span>
            </div>
          </div>
        </div>

        {/* hero image */}
        <div className="max-w-3xl mx-auto px-4 sm:px-6 -mb-2 mt-8">
          <div
            className="w-full aspect-[16/8] rounded-2xl bg-cover bg-center shadow-lg"
            style={{ backgroundImage: `url(${blog.image})` }}
            role="img"
            aria-label={blog.title}
          />
        </div>

        {/* article body */}
        <article className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
          <p className="text-lg text-gray-500 leading-relaxed border-l-4 border-cyan-500 pl-5 mb-8 italic">
            {blog.excerpt}
          </p>

          {article
            ? article.sections.map((s, i) => <RichSection key={i} section={s} />)
            : blog.content
                .split(/\n\s*\n/)
                .filter(Boolean)
                .map((p, i) => (
                  <p key={i} className="text-gray-700 leading-relaxed text-[1.05rem] mb-5">
                    {p}
                  </p>
                ))}

          {/* FAQ — also emitted as FAQPage JSON-LD above */}
          {faqs.length > 0 && (
            <section className="mt-10">
              <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-5">
                Frequently Asked Questions
              </h2>
              <div className="space-y-3">
                {faqs.map((f) => (
                  <div
                    key={f.q}
                    className="rounded-2xl border border-gray-200 bg-gray-50 px-6 py-5"
                  >
                    <h3 className="font-bold text-gray-900 mb-2">{f.q}</h3>
                    <p className="text-gray-700 leading-relaxed text-[1.02rem]">{f.a}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Keep exploring — curated internal links */}
          {furtherLinks.length > 0 && (
            <div className="mt-10 rounded-2xl border border-cyan-100 bg-cyan-50/60 px-6 py-5">
              <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-cyan-700 mb-3">
                Keep Exploring
              </h2>
              <div className="flex flex-wrap gap-2.5">
                {furtherLinks.map((l) => (
                  <Link
                    key={l.href + l.label}
                    href={l.href}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:border-cyan-400 hover:text-cyan-700 transition-all"
                  >
                    {l.label} <ArrowRight size={14} />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* CTA */}
          <div className="mt-12 rounded-2xl bg-[#071629] p-8 text-center">
            <h3 className="text-white text-xl sm:text-2xl font-bold mb-3">
              Need help applying this in your organisation?
            </h3>
            <p className="text-white/70 mb-6">
              Data Analogy helps enterprises build migration, analytics, and software
              capabilities that hold up in production.
            </p>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 bg-cyan-600 hover:bg-cyan-700 text-white font-medium rounded-full px-7 py-3 transition-colors"
            >
              Talk to Our Team <ArrowRight size={16} />
            </Link>
          </div>
        </article>

        {/* related posts */}
        {related.length > 0 && (
          <section className="border-t bg-gray-50 py-14">
            <div className="max-w-5xl mx-auto px-4 sm:px-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-8">Keep Reading</h2>
              <div className="grid sm:grid-cols-3 gap-6">
                {related.map((b) => (
                  <Link
                    key={b.id}
                    href={`/blogs/${b.slug}`}
                    className="group rounded-2xl overflow-hidden bg-white shadow-md hover:shadow-xl transition-shadow"
                  >
                    <div
                      className="h-36 bg-cover bg-center"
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
          </section>
        )}
      </main>

      <Footer siteConfig={siteConfig} />
    </div>
  );
}
