import React, { useState } from 'react';
import { ArrowUpRight, Clock } from 'lucide-react';
import { SALON_CONFIG, SalonService, ServiceCategory } from '../config/salonConfig';
import { formatInr } from '../logic/bookingLogic';
import { RevealSection, TiltCard } from './LuxuryPrimitives';

interface ServicesSectionProps {
  onSelectServiceForBooking: (serviceId: string) => void;
}

const CATEGORIES: ServiceCategory[] = [
  'All',
  'Hair',
  'Treatments',
  'Skin & Bridal',
  'Men & Family',
];

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectServiceForBooking,
}) => {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('All');

  const visibleServices: SalonService[] =
    activeCategory === 'All'
      ? SALON_CONFIG.services
      : SALON_CONFIG.services.filter((s) => s.category === activeCategory);

  return (
    <section id="services" className="relative z-10 py-20 sm:py-24 px-4 sm:px-8 max-w-6xl mx-auto">
      <RevealSection>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#d4af61]/15 pb-8">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs tracking-[0.25em] uppercase text-[#d4af61]">
              01. Curated Unisex Menu
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#f5efe6] text-balance leading-tight">
              Tailored Hair, Skin &amp; Bridal Rituals
            </h2>
            <p className="text-sm sm:text-base text-[#a69ea8] leading-relaxed">
              Transparent demo tariffs crafted for Sikkandar Chavadi families, professionals, and brides.
              Select any ritual to lock your chair immediately.
            </p>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div
            className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl border border-[#d4af61]/20 bg-[#110f16]/90 self-start lg:self-auto"
            role="tablist"
            aria-label="Filter salon services by category"
          >
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#d4af61] ${
                    active
                      ? 'bg-[#d4af61] text-[#07060a]'
                      : 'text-[#a69ea8] hover:text-[#f5efe6]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </RevealSection>

      {/* Editorial 2-Column / 3-Column Grid */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleServices.map((service, idx) => (
          <RevealSection key={service.id} delay={Math.min(idx * 0.04, 0.24)}>
            <TiltCard className="h-full p-6 flex flex-col justify-between">
              <div>
                {/* Quiet unboxed metadata line */}
                <div className="flex items-center justify-between gap-3 text-xs text-[#a69ea8]">
                  <span className="tracking-wide">
                    {service.category} · {service.forWhom}
                  </span>
                  {service.highlight && (
                    <span className="text-[#d88c9a] font-medium tracking-wide whitespace-nowrap">
                      {service.highlight}
                    </span>
                  )}
                </div>

                <h3 className="mt-3 font-display text-2xl font-semibold text-[#f5efe6] leading-snug">
                  {service.name}
                </h3>

                <p className="mt-2.5 text-sm text-[#a69ea8] leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-[#d4af61]/12 flex items-end justify-between gap-4">
                <div>
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-display text-3xl font-semibold text-[#edd294] tabular-nums">
                      {formatInr(service.priceInr)}
                    </span>
                    {service.originalPriceInr && (
                      <span className="text-xs text-[#a69ea8]/70 line-through tabular-nums">
                        {formatInr(service.originalPriceInr)}
                      </span>
                    )}
                  </div>
                  <div className="mt-1 inline-flex items-center gap-1.5 text-xs text-[#a69ea8] tabular-nums">
                    <Clock className="w-3.5 h-3.5 text-[#d4af61]" aria-hidden="true" />
                    <span>{service.durationMins} mins session</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectServiceForBooking(service.id)}
                  className="btn-shimmer inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#d4af61]/40 bg-[#191522] text-xs font-medium text-[#f5efe6] hover:bg-[#d4af61] hover:text-[#07060a] hover:border-[#d4af61] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#d4af61]"
                >
                  <span>Reserve</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </TiltCard>
          </RevealSection>
        ))}
      </div>
    </section>
  );
};
