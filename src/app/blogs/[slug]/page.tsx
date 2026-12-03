import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CalendarDays, Clock, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { db } from "@/lib/db";
import type { BlogData } from "@/lib/types";
import { BLOG_ARTICLES, type ArticleSection } from "@/lib/blog-articles";

const SITE_URL = "https://www.dataanalogy.com";

// Render at request time — never touches the DB during build (Docker-safe)
export const dynamic = "force-dynamic";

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

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const blog = await getBlog(slug);
  if (!blog) return { title: "Blog | Data Analogy" };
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
  const blog = await getBlog(slug);
  if (!blog) notFound();

  const article = BLOG_ARTICLES[slug];
  const plainBody =
    article?.sections
      .flatMap((s) => [...(s.paragraphs ?? []), ...(s.bullets ?? [])])
      .join(" ") ?? blog.content;
  const minutes = readingMinutes(plainBody || blog.excerpt);

  // related posts: same category first, then most recent others
  let related: BlogData[] = [];
  try {
    const all = await db.blog.findMany({
      where: { published: true },
      orderBy: { date: "desc" },
      take: 12,
    });
    const mapped: BlogData[] = all
      .filter((b) => b.slug !== slug)
      .map((b) => ({
        ...b,
        date: b.date.toISOString(),
        createdAt: b.createdAt.toISOString(),
        updatedAt: b.updatedAt.toISOString(),
      }));
    related = [
      ...mapped.filter((b) => b.category === blog.category),
      ...mapped.filter((b) => b.category !== blog.category),
    ].slice(0, 3);
  } catch {
    related = [];
  }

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
      dateModified: blog.updatedAt,
      mainEntityOfPage: `${SITE_URL}/blogs/${slug}`,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Blogs", item: `${SITE_URL}/#blog` },
        { "@type": "ListItem", position: 3, name: blog.title, item: `${SITE_URL}/blogs/${slug}` },
      ],
    },
  ];

  return (
    <main className="bg-white min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* header band */}
      <div className="bg-[#071629] pt-24 lg:pt-28 pb-10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <Link
            href="/#blog"
            className="flex w-fit items-center gap-2 text-white/70 hover:text-white text-sm font-medium mb-6 transition-colors"
          >
            <ArrowLeft size={16} /> Back to Blogs
          </Link>
          <Badge className="bg-cyan-600 text-white mb-4">{blog.category}</Badge>
          <h1 className="text-3xl sm:text-4xl font-bold text-white leading-tight mb-6">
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
  );
}
