"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Reveal, AccentLine } from "@/components/Reveal";
import { getIcon, type LucideIcon } from "@/lib/icons";
import { slugify } from "@/lib/slug";
import type { IndustryData } from "@/lib/types";

function industryHref(name: string) {
  return `/industries/${slugify(name)}`;
}

export function IndustriesSection({ industries }: { industries: IndustryData[] }) {
  const [active, setActive] = useState(0);

  const prev = useCallback(
    () => setActive((i) => (i - 1 + industries.length) % industries.length),
    [industries.length]
  );
  const next = useCallback(
    () => setActive((i) => (i + 1) % industries.length),
    [industries.length]
  );

  const getOffset = (offset: number) =>
    industries[(active + offset + industries.length) % industries.length];

  return (
    <section id="industries" className="py-12 lg:py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal variant="left">
          <div className="text-center mb-10 lg:mb-12">
            <Badge
              variant="outline"
              className="mb-4 border-cyan-200 text-cyan-700 uppercase tracking-[0.14em]"
            >
              Industries
            </Badge>
            <h2 className="text-[28px] sm:text-[32px] lg:text-[40px] font-bold text-gray-900 mb-4">
              Industries We Serve
            </h2>
            <AccentLine className="mx-auto origin-center" />
          </div>
        </Reveal>

        {/* Desktop Carousel */}
        <Reveal variant="zoom">
        <div className="hidden lg:flex items-center justify-center gap-4">
          <button
            onClick={prev}
            className="shrink-0 w-12 h-12 rounded-full border border-gray-200 bg-white hover:bg-gray-50 flex items-center justify-center shadow-sm transition-colors"
            aria-label="Previous"
          >
            <ChevronLeft size={24} className="text-gray-600" />
          </button>

          <div className="flex items-center justify-center gap-4 flex-1">
            {[-2, -1, 0, 1, 2].map((offset) => {
              const item = getOffset(offset);
              const isMain = offset === 0;
              const isSide = Math.abs(offset) === 1;
              const Icon: LucideIcon = getIcon(item.icon);
              const cardInner = (
                <>
                  <div className="absolute inset-0 bg-black/50" />
                  <div className="relative h-full flex flex-col items-center justify-center p-4 text-center">
                    <Icon
                      className="text-white drop-shadow-lg mb-2"
                      size={isMain ? 48 : 36}
                    />
                    <h3
                      className={`font-bold text-white drop-shadow-lg mb-1 ${
                        isMain ? "text-xl" : "text-base"
                      }`}
                    >
                      {item.name}
                    </h3>
                    {isMain && (
                      <p className="text-white/90 text-sm leading-relaxed">
                        {item.desc}
                      </p>
                    )}
                  </div>
                  {isMain && (
                    <span className="absolute bottom-4 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full bg-cyan-600/90 px-3.5 py-1.5 text-xs font-semibold text-white shadow-lg">
                      View Details <ArrowUpRight size={13} />
                    </span>
                  )}
                </>
              );
              const cardStyle = {
                backgroundImage: `url(${item.image})`,
                backgroundSize: "cover" as const,
                backgroundPosition: "center" as const,
              };
              const cardClasses = `relative rounded-3xl overflow-hidden transition-all duration-500 ${
                isMain
                  ? "w-64 h-80 scale-100 shadow-xl z-10 cursor-pointer ring-2 ring-cyan-400/60 hover:shadow-2xl hover:scale-[1.02]"
                  : isSide
                  ? "w-52 h-64 opacity-75 scale-95 cursor-pointer"
                  : "w-44 h-52 opacity-50 scale-90 cursor-pointer"
              }`;
              return isMain ? (
                <Link
                  key={`${item.id}-${offset}`}
                  href={industryHref(item.name)}
                  className={cardClasses}
                  style={cardStyle}
                  aria-label={`Open ${item.name} industry page`}
                >
                  {cardInner}
                </Link>
              ) : (
                <div
                  key={`${item.id}-${offset}`}
                  className={cardClasses}
                  style={cardStyle}
                  onClick={() =>
                    setActive((active + offset + industries.length) % industries.length)
                  }
                >
                  {cardInner}
                </div>
              );
            })}
          </div>

          <button
            onClick={next}
            className="shrink-0 w-12 h-12 rounded-full border border-gray-200 bg-white hover:bg-gray-50 flex items-center justify-center shadow-sm transition-colors"
            aria-label="Next"
          >
            <ChevronRight size={24} className="text-gray-600" />
          </button>
        </div>
        </Reveal>

        {/* Mobile: Scrollable Grid */}
        <Reveal variant="zoom" className="lg:hidden">
        <div
          className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-h-96 overflow-y-auto pr-2"
          style={{
            scrollbarWidth: "thin",
            scrollbarColor: "#cbd5e1 transparent",
          }}
        >
          {industries.map((item) => {
            const Icon: LucideIcon = getIcon(item.icon);
            return (
              <Link
                key={item.id}
                href={industryHref(item.name)}
                className="group relative rounded-2xl overflow-hidden h-40 sm:h-48"
                aria-label={`Open ${item.name} industry page`}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{ backgroundImage: `url(${item.image})` }}
                />
                <div className="absolute inset-0 bg-black/55 group-hover:bg-black/45 transition-colors" />
                <div className="relative h-full flex flex-col items-center justify-center p-3 text-center">
                  <Icon className="text-white drop-shadow mb-2" size={32} />
                  <h3 className="font-bold text-white text-sm drop-shadow">
                    {item.name}
                  </h3>
                  <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-cyan-600/85 px-2.5 py-1 text-[10px] font-semibold text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    View Details <ArrowUpRight size={11} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
        </Reveal>
      </div>
    </section>
  );
}
