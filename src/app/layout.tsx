import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

/*
 * Typography system:
 *   --font-heading → Plus Jakarta Sans (headings, stats, brand) — geometric, modern, enterprise-trustworthy
 *   --font-body    → Inter (body, UI, forms) — the corporate readability standard
 *   --font-mono    → JetBrains Mono (numbers, code)
 * Variable fonts: full weight range, zero layout shift, display swap.
 */
const heading = Plus_Jakarta_Sans({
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
  title: "Data Analogy – Turning Enterprise Data Into Scalable Solutions",
  description:
    "Data Analogy is a technology services company helping organizations manage, migrate, and make sense of their data — SAP Data Migration, Software Development, and Data Analytics solutions.",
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
    title: "Data Analogy – Turning Enterprise Data Into Scalable Solutions",
    description:
      "Technology services company focused on SAP data migration, software development, and data analytics.",
    type: "website",
    siteName: "Data Analogy",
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
      </body>
    </html>
  );
}
