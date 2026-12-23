"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Reveal, AccentLine } from "@/components/Reveal";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { slugify } from "@/lib/slug";
import { getIcon, type LucideIcon } from "@/lib/icons";
import type { ServiceData } from "@/lib/types";

export function ServicesSection({ services }: { services: ServiceData[] }) {
  return (
    <section id="services" className="py-12 lg:py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal variant="left">
          <div className="text-center mb-10 lg:mb-12">
            <Badge
              variant="outline"
              className="mb-4 border-cyan-200 text-cyan-700 uppercase tracking-[0.14em]"
            >
              What We Offer
            </Badge>
            <h2 className="text-[28px] sm:text-[32px] lg:text-[40px] font-bold text-gray-900 mb-4">
              Our Services
            </h2>
            <AccentLine className="mx-auto origin-center mb-6" />
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              End-to-end technology solutions tailored to scale your enterprise.
            </p>
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon: LucideIcon = getIcon(service.icon);
            return (
              <Reveal key={service.id} variant="down" delay={(index % 3) * 0.12}>
              <Link
                href={`/services/${slugify(service.title)}`}
                className="block h-full"
                aria-label={`View ${service.title} details`}
              >
              <Card
                className="group h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-gray-50 border-gray-200"
              >
              <CardHeader className="pb-3">
  <div className="flex items-center gap-3">
    <div
      className={`w-12 h-12 shrink-0 rounded-xl ${service.bgColor} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
    >
      <Icon className={service.color} size={24} />
    </div>
    <CardTitle className="text-lg font-bold text-gray-900">
      {service.title}
    </CardTitle>
  </div>
</CardHeader>
                <CardContent>
                  <p className="text-gray-600 leading-relaxed">{service.desc}</p>
                  <span className="inline-flex items-center gap-1.5 mt-4 text-sm font-semibold text-cyan-700 group-hover:gap-3 transition-all">
                    Learn More
                    <ArrowRight size={15} />
                  </span>
                </CardContent>
              </Card>
              </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
