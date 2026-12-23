"use client";

import { Badge } from "@/components/ui/badge";
import { Reveal, AccentLine } from "@/components/Reveal";
import { getIcon, type LucideIcon } from "@/lib/icons";
import type { PillarData } from "@/lib/types";

export function PillarsSection({ pillars }: { pillars: PillarData[] }) {
  return (
    <section id="pillars" className="py-12 lg:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal variant="left">
          <div className="text-center mb-10 lg:mb-12">
            <Badge
              variant="outline"
              className="mb-4 border-cyan-200 text-cyan-700 uppercase tracking-[0.14em]"
            >
              Our Foundation
            </Badge>
            <h2 className="text-[28px] sm:text-[32px] lg:text-[40px] font-bold text-gray-900 mb-4">
              Our {pillars.length} Pillars of Engineering
            </h2>
            <AccentLine className="mx-auto origin-center" />
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {pillars.map((pillar, index) => {
            const Icon: LucideIcon = getIcon(pillar.icon);
            return (
              <Reveal key={pillar.id} variant="down" delay={index * 0.12}>
              <div
                className="group relative rounded-2xl overflow-hidden h-72 sm:h-80 cursor-pointer"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url(${pillar.image})` }}
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${pillar.gradient} opacity-80 group-hover:opacity-90 transition-opacity duration-300`}
                />
                <div className="relative h-full flex flex-col justify-between p-5">
                  <div>
                    <Icon className="text-white drop-shadow-lg mb-3" size={40} />
                    <h3 className="text-2xl font-bold text-white drop-shadow-lg">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="text-white/95 text-sm leading-relaxed drop-shadow">
                    {pillar.desc}
                  </p>
                </div>
              </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
