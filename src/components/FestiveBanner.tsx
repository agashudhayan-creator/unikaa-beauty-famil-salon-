import React from 'react';
import { CalendarCheck, Sparkles } from 'lucide-react';
import { SALON_CONFIG } from '../config/salonConfig';
import { formatInr } from '../logic/bookingLogic';
import { MagneticShimmerButton, RevealSection } from './LuxuryPrimitives';

interface FestiveBannerProps {
  onClaimFestiveOffer: (serviceId: string) => void;
}

export const FestiveBanner: React.FC<FestiveBannerProps> = ({ onClaimFestiveOffer }) => {
  const { festiveOffer } = SALON_CONFIG;

  return (
    <section id="offers" className="relative z-10 py-10 px-4 sm:px-8 max-w-6xl mx-auto">
      <RevealSection>
        <div className="relative overflow-hidden rounded-2xl border border-[#d4af61]/35 bg-gradient-to-br from-[#19131f] via-[#110d15] to-[#1d1418] p-7 sm:p-12">
          {/* Subtle atmospheric radial sheen */}
          <div
            className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full blur-[90px] opacity-35"
            style={{
              background: 'radial-gradient(circle, #d4af61 0%, #d88c9a 50%, transparent 75%)',
            }}
            aria-hidden="true"
          />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs tracking-[0.24em] uppercase text-[#d88c9a]">
                <Sparkles className="w-3.5 h-3.5 text-[#d4af61]" aria-hidden="true" />
                <span>{festiveOffer.season}</span>
              </div>

              <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#f5efe6] text-balance leading-[1.08]">
                {festiveOffer.discountHeadline} on{' '}
                <span className="italic text-[#edd294]">{festiveOffer.featuredDealTitle}</span>
              </h2>

              <p className="text-sm sm:text-base text-[#a69ea8] max-w-xl leading-relaxed">
                {festiveOffer.subtext}
              </p>

              <p className="text-xs text-[#a69ea8]/80 tracking-wide">
                {festiveOffer.validThrough} · {SALON_CONFIG.brand.locality}, {SALON_CONFIG.brand.city}
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row lg:items-end xl:items-center justify-between gap-6 rounded-xl border border-[#d4af61]/25 bg-[#07060a]/70 p-6">
              <div>
                <div className="text-xs tracking-[0.2em] uppercase text-[#a69ea8]">
                  Festive Signature Rate
                </div>
                <div className="mt-1 flex items-baseline gap-3">
                  <span className="font-display text-4xl sm:text-5xl font-semibold text-[#edd294] tabular-nums">
                    {formatInr(festiveOffer.featuredPriceInr)}
                  </span>
                  <span className="text-sm text-[#a69ea8] line-through tabular-nums">
                    {formatInr(festiveOffer.originalPriceInr)}
                  </span>
                </div>
                <div className="mt-1 text-xs text-[#d88c9a]">
                  Save {formatInr(festiveOffer.originalPriceInr - festiveOffer.featuredPriceInr)} on your session
                </div>
              </div>

              <MagneticShimmerButton
                type="button"
                onClick={() => onClaimFestiveOffer(festiveOffer.featuredServiceId)}
                className="w-full sm:w-auto"
              >
                <CalendarCheck className="w-4 h-4" aria-hidden="true" />
                <span>Claim Offer Slot</span>
              </MagneticShimmerButton>
            </div>
          </div>
        </div>
      </RevealSection>
    </section>
  );
};
