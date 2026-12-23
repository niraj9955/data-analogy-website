import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, Compass, SearchX } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found | Data Analogy",
  description: "The page you are looking for does not exist. Explore Data Analogy services, industries, and insights instead.",
  robots: { index: false, follow: true },
};

const QUICK_LINKS = [
  { href: "/#services", label: "Our Services" },
  { href: "/#industries", label: "Industries We Serve" },
  { href: "/#blog", label: "Blog & Insights" },
  { href: "/#contact", label: "Contact Us" },
];

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-[#071629] text-white">
      <main className="flex-1 flex items-center justify-center px-4 py-16">
        <div className="max-w-xl w-full text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-cyan-600/20 border border-cyan-400/30 mb-8">
            <SearchX className="text-cyan-400" size={32} />
          </div>

          <p className="text-cyan-400 font-semibold tracking-[0.2em] text-sm uppercase mb-4">
            Error 404
          </p>
          <h1 className="text-[56px] sm:text-[72px] font-bold leading-none mb-4">
            404
          </h1>
          <h2 className="text-2xl font-semibold mb-4">
            This page could not be found.
          </h2>
          <p className="text-white/70 mb-10 leading-relaxed">
            The page may have moved, been renamed, or never existed. Let&apos;s get
            you back on track.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-cyan-600 hover:bg-cyan-700 text-white font-medium rounded-full px-7 py-3 transition-colors"
            >
              <ArrowLeft size={16} /> Back to Home
            </Link>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 border border-white/25 hover:border-cyan-400 hover:text-cyan-300 text-white/85 rounded-full px-7 py-3 transition-colors"
            >
              <Compass size={16} /> Talk to Our Experts
            </Link>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-left">
            <p className="text-sm font-semibold text-white/80 mb-4">
              Popular destinations
            </p>
            <ul className="grid sm:grid-cols-2 gap-3">
              {QUICK_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-white/65 hover:text-cyan-300 text-sm transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}
