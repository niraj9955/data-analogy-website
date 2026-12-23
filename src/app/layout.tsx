import type { Metadata } from "next";
import { Inter, Sora, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

/*
 * Typography system:
 *   --font-heading → Sora (headings, brand) — geometric tech-corporate face, the SAP/SaaS enterprise look
 *   --font-body    → Inter (body, UI, forms) — the corporate readability standard
 *   --font-mono    → JetBrains Mono (numbers, stats, code)
 * Variable fonts: full weight range, zero layout shift, display swap.
 */
const heading = Sora({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const body = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  weight: "500",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://www.dataanalogy.com";
const OG_IMAGE = "/og-image.png"; // 1200x630 branded share preview
const SITE_TITLE = "Data Analogy – Turning Enterprise Data Into Scalable Solutions";
const SITE_DESCRIPTION =
  "Data Analogy is a technology services company helping organizations manage, migrate, and make sense of their data — SAP Data Migration, Software Development, and Data Analytics solutions.";

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Data Analogy",
    alternateName: ["DataAnalogy.Com", "DataAnalogy", "dataanalogy.com"],
    url: siteUrl,
  },
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Data Analogy",
    alternateName: ["DataAnalogy.Com", "DataAnalogy"],
    url: siteUrl,
    logo: `${siteUrl}/icon-512.png`,
    email: "contact@dataanalogy.com",
    sameAs: ["https://www.linkedin.com/company/data-analogy-da/"],
    description:
      "Technology services company focused on SAP data migration, software development, and data analytics.",
  },
];

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  // Brand-first, exact-match title — users search "data analogy" (two words)
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    "Data Analogy",
    "DataAnalogy",
    "dataanalogy.com",
    "SAP Data Migration",
    "Software Development",
    "Data Analytics",
    "Enterprise Solutions",
    "Tech Consulting",
  ],
  authors: [{ name: "Data Analogy" }],
  alternates: { canonical: "/" },
  openGraph: {
    title: SITE_TITLE,
    description:
      "Technology services company focused on SAP data migration, software development, and data analytics.",
    type: "website",
    siteName: "Data Analogy",
    url: siteUrl,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Data Analogy — Turning Enterprise Data Into Scalable Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${heading.variable} ${body.variable} ${mono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
        {/* Vercel Analytics: page views + referrers, zero-config on Vercel.
            Speed Insights: real-user Core Web Vitals (LCP/CLS/INP) → dashboard. */}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
