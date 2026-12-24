import { getInitData } from "@/lib/init-data";
import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { ServicesSection } from "@/components/sections/Services";
import { PillarsSection } from "@/components/sections/Pillars";
import { IndustriesSection } from "@/components/sections/Industries";
import { BlogSection } from "@/components/sections/BlogSection";
import { WhyUs } from "@/components/sections/WhyUs";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/sections/Footer";

// ISR: the homepage is prerendered at build and served straight from the
// CDN edge (fast TTFB globally). In the background it revalidates every 60s,
// so admin edits appear within a minute. Full HTML stays crawlable, and
// DB unreachable? getInitData() falls back to static seed content.
export const revalidate = 60;

export default async function HomePage() {
  const { siteConfig, services, pillars, industries, blogs, navLinks } =
    await getInitData();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar navLinks={navLinks} companyName={siteConfig.companyName} />
      <main className="flex-1">
        <Hero siteConfig={siteConfig} services={services} />
        <About siteConfig={siteConfig} />
        <ServicesSection services={services} />
        <PillarsSection pillars={pillars} />
        <IndustriesSection industries={industries} />
        <BlogSection blogs={blogs} />
        <WhyUs siteConfig={siteConfig} />
        <ContactSection siteConfig={siteConfig} />
      </main>
      <Footer siteConfig={siteConfig} />
    </div>
  );
}
