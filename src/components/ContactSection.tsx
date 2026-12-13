import React from 'react';
import { ArrowUpRight, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SALON_CONFIG } from '../config/salonConfig';
import { buildWhatsAppBookingUrl } from '../logic/bookingLogic';
import { RevealSection, TiltCard } from './LuxuryPrimitives';
import { UnikaaLogoMark } from './UnikaaLogo';

export const ContactSection: React.FC = () => {
  const { brand } = SALON_CONFIG;

  const cards = [
    {
      title: 'Call Desk',
      detail: brand.phoneDisplay,
      meta: 'Direct Salon Inquiries · 7 Days',
      href: `tel:${brand.phoneDial}`,
      actionLabel: 'Call Now',
      icon: Phone,
      external: false,
    },
    {
      title: 'WhatsApp',
      detail: brand.phoneDisplay,
      meta: 'Instant Slips & Consultations',
      href: buildWhatsAppBookingUrl(),
      actionLabel: 'Message on WhatsApp',
      icon: MessageCircle,
      external: true,
    },
    {
      title: 'Instagram',
      detail: brand.instagramHandle,
      meta: `${SALON_CONFIG.instagramInsights.posts} Posts · ${SALON_CONFIG.instagramInsights.followers.toLocaleString('en-IN')} Followers`,
      href: brand.instagramUrl,
      actionLabel: 'Follow Feed',
      icon: Instagram,
      external: true,
    },
    {
      title: 'Visit Studio',
      detail: 'N.P Towers #16, Sikkandar Chavadi',
      meta: 'Near Chennai Hot Puffs, Alanganallur Main Rd',
      href: brand.mapsUrl,
      actionLabel: 'Open Google Maps',
      icon: MapPin,
      external: true,
    },
  ];

  return (
    <>
      <section id="contact" className="relative z-10 py-20 sm:py-24 px-4 sm:px-8 max-w-6xl mx-auto">
        <RevealSection>
          <div className="space-y-3 max-w-2xl border-b border-[#d4af61]/15 pb-8">
            <p className="text-xs tracking-[0.25em] uppercase text-[#d4af61]">
              04. Studio Concierge &amp; Directions
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#f5efe6] text-balance leading-tight">
              Visit Us in Sikkandar Chavadi
            </h2>
            <p className="text-sm sm:text-base text-[#a69ea8] leading-relaxed">
              {brand.address}
            </p>
          </div>
        </RevealSection>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <RevealSection key={card.title} delay={idx * 0.05}>
                <a
                  href={card.href}
                  target={card.external ? '_blank' : undefined}
                  rel={card.external ? 'noopener noreferrer' : undefined}
                  className="block h-full group focus-visible:outline-2 focus-visible:outline-[#d4af61] rounded-xl"
                >
                  <TiltCard className="h-full p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="w-10 h-10 rounded-lg border border-[#d4af61]/30 bg-[#1a1524] flex items-center justify-center text-[#edd294]">
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <ArrowUpRight
                          className="w-4 h-4 text-[#a69ea8] group-hover:text-[#edd294] transition-colors"
                          aria-hidden="true"
                        />
                      </div>

                      <div className="mt-5 text-xs tracking-wider uppercase text-[#d88c9a]">
                        {card.title}
                      </div>
                      <div className="mt-1 font-display text-xl font-semibold text-[#f5efe6] break-words">
                        {card.detail}
                      </div>
                      <p className="mt-1.5 text-xs text-[#a69ea8] leading-relaxed">{card.meta}</p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#d4af61]/12 text-xs font-medium text-[#edd294] group-hover:text-[#f5efe6] transition-colors">
                      {card.actionLabel}
                    </div>
                  </TiltCard>
                </a>
              </RevealSection>
            );
          })}
        </div>
      </section>

      {/* Quiet Editorial Footer */}
      <footer className="relative z-10 border-t border-[#d4af61]/15 bg-[#07060a]/90 pb-24 md:pb-12 pt-12 px-4 sm:px-8">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-3.5">
            <UnikaaLogoMark className="w-10 h-10" />
            <div>
              <div className="font-display text-xl font-semibold text-[#f5efe6]">
                {brand.name}
              </div>
              <div className="text-xs text-[#a69ea8]">
                {brand.tagline} · {brand.hours}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-[#a69ea8]">
            <a href="#services" className="hover:text-[#edd294] transition-colors">
              Services
            </a>
            <a href="#offers" className="hover:text-[#edd294] transition-colors">
              Festive Offer
            </a>
            <a href="#insights" className="hover:text-[#edd294] transition-colors">
              Insights
            </a>
            <a href="#booking" className="hover:text-[#edd294] transition-colors">
              Book Slot
            </a>
            <span className="text-[#a69ea8]/70">
              Interactive Sales Demo · Madurai
            </span>
          </div>
        </div>
      </footer>
    </>
  );
};
