import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { db } from "@/lib/db";
import type { ServiceData } from "@/lib/types";
import { SERVICE_DETAILS } from "@/lib/service-details";
import { slugify } from "@/lib/slug";
import { getIcon, type LucideIcon } from "@/lib/icons";

const SITE_URL = "https://www.dataanalogy.com";

// Render at request time — never touches the DB during build (Docker-safe)
export const dynamic = "force-dynamic";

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

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = await getService(slug);
  if (!service) return { title: "Services | Data Analogy" };
  return {
    title: `${service.title} Services | Data Analogy`,
    description: service.desc,
    alternates: { canonical: `/services/${slug}` },
    openGraph: {
      title: `${service.title} Services | Data Analogy`,
      description: service.desc,
      url: `${SITE_URL}/services/${slug}`,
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

  const detail = SERVICE_DETAILS[slug];
  const Icon: LucideIcon = getIcon(service.icon);
  const others = (await getServices())
    .filter((s) => slugify(s.title) !== slug)
    .slice(0, 5);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: `${service.title} — Data Analogy`,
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
        { "@type": "ListItem", position: 3, name: service.title, item: `${SITE_URL}/services/${slug}` },
      ],
    },
  ];

  return (
    <main className="bg-white min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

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
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4">
            {service.title}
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
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">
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
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">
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
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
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

        {/* CTA */}
        <div className="rounded-2xl bg-[#071629] p-8 sm:p-10 text-center">
          <h3 className="text-white text-2xl font-bold mb-3">
            Discuss your {service.title.toLowerCase()} project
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
                  {s.title} <ArrowRight size={14} />
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
