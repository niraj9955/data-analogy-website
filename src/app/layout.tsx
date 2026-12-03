import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

// Inter — crisp neo-grotesque, the modern corporate standard for enterprise sites.
// Excellent readability at all sizes, zero rendering quirks across platforms.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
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
        className={`${inter.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
