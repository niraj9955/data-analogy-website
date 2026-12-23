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

// SSR at request time — the full homepage HTML (hero, services, industries,
// blogs, footer) is in the server response, crawlable without JS execution.
// DB unreachable? getInitData() falls back to static seed content.
export const dynamic = "force-dynamic";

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
