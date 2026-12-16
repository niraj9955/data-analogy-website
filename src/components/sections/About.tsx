"use client";

import { CheckCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Reveal, AccentLine } from "@/components/Reveal";
import type { SiteConfigData } from "@/lib/types";

export function About({ siteConfig }: { siteConfig: SiteConfigData }) {
  const whatWeDoItems = siteConfig.whatWeDoItems
    ? siteConfig.whatWeDoItems.split("|")
    : [];

  return (
    <section id="about" className="py-20 lg:py-28 bg-white overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <Reveal variant="left">
            <div>
              <Badge
                variant="outline"
                className="mb-4 border-cyan-200 text-cyan-700 uppercase tracking-[0.14em]"
              >
                About Us
              </Badge>
              <h2 className="text-[28px] sm:text-[32px] lg:text-[40px] font-bold text-gray-900 mb-3">
                {siteConfig.aboutTitle}
              </h2>
              <AccentLine className="origin-left mb-6" />
              <p className="text-lg text-gray-600 leading-relaxed">
                {siteConfig.aboutText1}
              </p>
              <p className="text-lg text-gray-600 leading-relaxed mt-4">
                {siteConfig.aboutText2}
              </p>
            </div>
          </Reveal>

          <Reveal variant="right" delay={0.15}>
            <div>
              <Badge
                variant="outline"
                className="mb-4 border-cyan-200 text-cyan-700 uppercase tracking-[0.14em]"
              >
                Our Expertise
              </Badge>
              <h2 className="text-[28px] sm:text-[32px] lg:text-[40px] font-bold text-gray-900 mb-3">
                {siteConfig.whatWeDoTitle}
              </h2>
              <AccentLine className="origin-left mb-6" />
              <ul className="space-y-4">
                {whatWeDoItems.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="text-cyan-600 mt-1 shrink-0" size={20} />
                    <span className="text-gray-600 text-lg">{item.trim()}</span>
                  </li>
                ))}
              </ul>
              <p className="text-lg text-gray-600 mt-6 font-medium">
                {siteConfig.whatWeDoClosing}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
