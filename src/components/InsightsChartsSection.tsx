import React, { useEffect, useRef, useState } from 'react';
import { Instagram, TrendingUp } from 'lucide-react';
import { SALON_CONFIG } from '../config/salonConfig';
import { RevealSection } from './LuxuryPrimitives';

export const InsightsChartsSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setInView(true);
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.18 }
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  const { topServices, clientMix, busiestDays } = SALON_CONFIG.analytics;

  // Compute SVG donut ring segments (r = 52, circumference = 2 * PI * 52 ≈ 326.73)
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  let cumulativePercent = 0;

  return (
    <section
      id="insights"
      ref={sectionRef}
      className="relative z-10 py-20 sm:py-24 px-4 sm:px-8 max-w-6xl mx-auto"
    >
      <RevealSection>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#d4af61]/15 pb-8">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs tracking-[0.25em] uppercase text-[#d4af61]">
              02. Madurai Salon Insights
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#f5efe6] text-balance leading-tight">
              Built Around Real Client Demand
            </h2>
            <p className="text-sm sm:text-base text-[#a69ea8] leading-relaxed">
              Sample analytics modeled on Unikaa&apos;s {SALON_CONFIG.instagramInsights.followers.toLocaleString('en-IN')}-follower
              Instagram community and Sikkandar Chavadi walk-in patterns.
            </p>
          </div>

          <a
            href={SALON_CONFIG.brand.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs tracking-wide text-[#edd294] hover:text-[#f5efe6] transition-colors whitespace-nowrap shrink-0"
          >
            <Instagram className="w-4 h-4 text-[#d88c9a]" aria-hidden="true" />
            <span>{SALON_CONFIG.brand.instagramHandle}</span>
          </a>
        </div>
      </RevealSection>

      {/* 3 Animated Chart Panels */}
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart 1: Top Services Horizontal Bars */}
        <RevealSection delay={0.05} className="lg:col-span-1">
          <div className="h-full rounded-xl border border-[#d4af61]/18 bg-[#121018]/90 p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-2xl font-semibold text-[#f5efe6]">
                  Top Requested Services
                </h3>
                <TrendingUp className="w-4 h-4 text-[#d4af61]" aria-hidden="true" />
              </div>
              <p className="mt-1 text-xs text-[#a69ea8]">
                Monthly sample bookings across unisex chairs
              </p>

              <div className="mt-6 space-y-4">
                {topServices.map((item, idx) => (
                  <div key={item.label} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs gap-2">
                      <span className="text-[#f5efe6] truncate">{item.label}</span>
                      <span className="text-[#edd294] font-medium tabular-nums shrink-0">
                        {item.bookings} visits
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-[#1d1927] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#9e7c36] via-[#d4af61] to-[#d88c9a] transition-all duration-1000 ease-out"
                        style={{
                          width: inView ? `${item.share}%` : '0%',
                          transitionDelay: `${idx * 90}ms`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#d4af61]/12 text-xs text-[#a69ea8]">
              Hair Cuts &amp; Smoothening drive 58% of repeat family visits.
            </div>
          </div>
        </RevealSection>

        {/* Chart 2: Client Mix Animated Donut */}
        <RevealSection delay={0.1} className="lg:col-span-1">
          <div className="h-full rounded-xl border border-[#d4af61]/18 bg-[#121018]/90 p-6 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#f5efe6]">
                Unisex Family Mix
              </h3>
              <p className="mt-1 text-xs text-[#a69ea8]">
                Balanced clientele across women, men &amp; kids
              </p>

              <div className="mt-6 flex items-center justify-center">
                <div className="relative w-44 h-44">
                  <svg viewBox="0 0 140 140" className="w-full h-full -rotate-90" aria-label="Client mix donut chart">
                    <circle
                      cx="70"
                      cy="70"
                      r={radius}
                      fill="none"
                      stroke="#1d1927"
                      strokeWidth="16"
                    />
                    {clientMix.map((seg, i) => {
                      const dashLength = (seg.percentage / 100) * circumference;
                      const dashOffset = -(cumulativePercent / 100) * circumference;
                      cumulativePercent += seg.percentage;
                      return (
                        <circle
                          key={seg.label}
                          cx="70"
                          cy="70"
                          r={radius}
                          fill="none"
                          stroke={seg.color}
                          strokeWidth="16"
                          strokeLinecap="butt"
                          strokeDasharray={`${inView ? dashLength : 0} ${circumference}`}
                          strokeDashoffset={dashOffset}
                          style={{
                            transition: `stroke-dasharray 950ms cubic-bezier(0.16, 1, 0.3, 1) ${i * 140}ms`,
                          }}
                        />
                      );
                    })}
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="font-display text-2xl font-semibold text-[#edd294] tabular-nums">
                      100%
                    </span>
                    <span className="text-[11px] uppercase tracking-widest text-[#a69ea8]">
                      Unisex
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-5 space-y-2.5">
                {clientMix.map((seg) => (
                  <div key={seg.label} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2.5 text-[#f5efe6]">
                      <span
                        className="w-2.5 h-2.5 rounded-sm shrink-0"
                        style={{ backgroundColor: seg.color }}
                        aria-hidden="true"
                      />
                      <span>{seg.label}</span>
                    </div>
                    <span className="font-medium text-[#edd294] tabular-nums">
                      {seg.percentage}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#d4af61]/12 text-xs text-[#a69ea8]">
              Dedicated grooming &amp; styling zones for the entire family.
            </div>
          </div>
        </RevealSection>

        {/* Chart 3: Busiest Days Occupancy */}
        <RevealSection delay={0.15} className="lg:col-span-1">
          <div className="h-full rounded-xl border border-[#d4af61]/18 bg-[#121018]/90 p-6 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#f5efe6]">
                Busiest Salon Days
              </h3>
              <p className="mt-1 text-xs text-[#a69ea8]">
                Peak chair occupancy — reserve Fri–Sun slots early
              </p>

              <div className="mt-8 h-48 flex items-end justify-between gap-2.5 px-1">
                {busiestDays.map((d, idx) => {
                  const isWeekend = d.occupancy >= 80;
                  return (
                    <div
                      key={d.day}
                      className="flex-1 h-full flex flex-col items-center justify-end gap-2"
                    >
                      <span className="text-[11px] text-[#a69ea8] tabular-nums">
                        {d.occupancy}%
                      </span>
                      <div className="w-full h-32 rounded-t-md bg-[#1d1927] flex items-end overflow-hidden">
                        <div
                          className={`w-full rounded-t-md transition-all duration-900 ease-out ${
                            isWeekend
                              ? 'bg-gradient-to-t from-[#d4af61] to-[#edd294]'
                              : 'bg-gradient-to-t from-[#7a5d29] to-[#b78f46]'
                          }`}
                          style={{
                            height: inView ? `${d.occupancy}%` : '0%',
                            transitionDelay: `${idx * 75}ms`,
                          }}
                        />
                      </div>
                      <span
                        className={`text-xs font-medium ${
                          isWeekend ? 'text-[#edd294]' : 'text-[#a69ea8]'
                        }`}
                      >
                        {d.day}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#d4af61]/12 text-xs text-[#a69ea8]">
              Weekend slots fill 3× faster — online slot booking cuts wait time.
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
};
