import React, { useState } from 'react';
import { ArrowRight, CalendarCheck, Instagram, MapPin, Sparkles } from 'lucide-react';
import { BookingRecord, SALON_CONFIG } from './config/salonConfig';
import { AtmosphericBackground } from './components/AtmosphericBackground';
import { BookingSection } from './components/BookingSection';
import { ContactSection } from './components/ContactSection';
import { FestiveBanner } from './components/FestiveBanner';
import { InsightsChartsSection } from './components/InsightsChartsSection';
import { IntroSplash } from './components/IntroSplash';
import {
  CountUpStat,
  MagneticShimmerButton,
  RotatingTextBadge,
  ScrollProgressBar,
} from './components/LuxuryPrimitives';
import { MobileActionBar } from './components/MobileActionBar';
import { ServicesSection } from './components/ServicesSection';
import { UnikaaConciergeChat } from './components/UnikaaConciergeChat';
import { UnikaaLogoMark } from './components/UnikaaLogo';

export default function App() {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    SALON_CONFIG.services[0].id
  );
  const [bookedSlotsMap, setBookedSlotsMap] = useState<Record<string, string[]>>(
    () => SALON_CONFIG.sampleBookedSlots
  );
  const [latestBooking, setLatestBooking] = useState<BookingRecord | null>(null);
  const [igImageError, setIgImageError] = useState(false);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectServiceForBooking = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    scrollToSection('booking');
  };

  const handleConfirmBooking = (
    record: BookingRecord,
    nextBookedMap: Record<string, string[]>
  ) => {
    setBookedSlotsMap(nextBookedMap);
    setLatestBooking(record);
  };

  const marqueeItems = [
    'Signature Hair Cut ₹399',
    'Straightening / Smoothening ₹3,999',
    'Luxury Keratin ₹4,999',
    'Hair Botox ₹4,999',
    'Luxe Facials & Bridal Makeovers',
    'Unisex Family Salon · Sikkandar Chavadi, Madurai',
  ];

  return (
    <div className="relative min-h-screen bg-[#07060a] text-[#f5efe6] overflow-x-clip">
      <IntroSplash />
      <ScrollProgressBar />
      <AtmosphericBackground />

      {/* Top Navigation Bar: Strict 3-Zone Contract */}
      <header className="relative md:sticky md:top-0 z-30 border-b border-[#d4af61]/15 bg-[#07060a]/85 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Mark */}
          <a
            href="#top"
            className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#d4af61] rounded-md"
          >
            <UnikaaLogoMark className="w-9 h-9" showWordmark />
          </a>

          {/* Zone 2: Concise single-line nav links */}
          <nav
            className="hidden md:flex items-center gap-7 text-sm text-[#a69ea8]"
            aria-label="Primary navigation"
          >
            <a
              href="#services"
              className="hover:text-[#edd294] transition-colors whitespace-nowrap shrink-0"
            >
              Services
            </a>
            <a
              href="#offers"
              className="hover:text-[#edd294] transition-colors whitespace-nowrap shrink-0"
            >
              Festive Offer
            </a>
            <a
              href="#insights"
              className="hover:text-[#edd294] transition-colors whitespace-nowrap shrink-0"
            >
              Insights
            </a>
            <a
              href="#booking"
              className="hover:text-[#edd294] transition-colors whitespace-nowrap shrink-0"
            >
              Book Slot
            </a>
            <a
              href="#contact"
              className="hover:text-[#edd294] transition-colors whitespace-nowrap shrink-0"
            >
              Contact
            </a>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('booking')}
              className="btn-shimmer rounded-lg bg-[#d4af61] px-4 py-2 text-xs font-semibold text-[#07060a] hover:bg-[#edd294] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#d4af61]"
            >
              Reserve Slot
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="relative z-10">
        {/* HERO SECTION */}
        <section className="pt-12 pb-16 sm:pt-16 sm:pb-24 px-4 sm:px-8 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Editorial Narrative */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
              <div className="space-y-6">
                <div className="flex flex-wrap items-center gap-2 text-xs tracking-[0.22em] uppercase text-[#d4af61]">
                  <span>Unikaa Beauty Family Salon</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#d88c9a]">Unisex</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#a69ea8]">Sikkandar Chavadi, Madurai</span>
                </div>

                <h1 className="font-display text-[clamp(2.5rem,5vw,4.35rem)] font-semibold text-[#f5efe6] leading-[1.03] text-balance">
                  Expert Care,{' '}
                  <span className="italic text-[#edd294]">Trendy Styles</span> &amp; Luxe
                  Makeovers
                </h1>

                <p className="text-base sm:text-lg text-[#a69ea8] max-w-xl leading-relaxed">
                  From precision family haircuts and mirror-gloss smoothening to signature keratin,
                  botox, and bridal artistry — experience Madurai&apos;s serene unisex salon at N.P
                  Towers #16, Alanganallur Main Road.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <MagneticShimmerButton
                    type="button"
                    onClick={() => scrollToSection('booking')}
                  >
                    <CalendarCheck className="w-4 h-4" aria-hidden="true" />
                    <span>Book Appointment</span>
                  </MagneticShimmerButton>

                  <a
                    href="#offers"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#d4af61]/30 px-5 py-3 text-sm text-[#edd294] hover:border-[#d4af61] hover:text-[#f5efe6] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>60% Festive Reserve</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Count-up Salon Community Metrics */}
              <div className="grid grid-cols-3 gap-5 pt-7 border-t border-[#d4af61]/15">
                <CountUpStat
                  target={SALON_CONFIG.instagramInsights.followers}
                  suffix="+"
                  label="Instagram Community"
                />
                <CountUpStat
                  target={SALON_CONFIG.instagramInsights.posts}
                  suffix="+"
                  label="Style Looks Shared"
                />
                <CountUpStat
                  target={SALON_CONFIG.instagramInsights.avgRating}
                  decimals={1}
                  suffix="★"
                  label="Client Satisfaction"
                />
              </div>
            </div>

            {/* Right Editorial Brand Emblem & Transformed Identity Showcase */}
            <div className="lg:col-span-5 flex">
              <div className="relative w-full rounded-2xl border border-[#d4af61]/28 bg-gradient-to-b from-[#161220] via-[#100e16] to-[#0b090f] p-7 sm:p-8 flex flex-col justify-between overflow-hidden">
                {/* Ambient gold glow behind emblem */}
                <div
                  className="pointer-events-none absolute top-12 left-1/2 -translate-x-1/2 w-64 h-64 rounded-full blur-[70px] opacity-30"
                  style={{
                    background:
                      'radial-gradient(circle, #d4af61 0%, #d88c9a 55%, transparent 75%)',
                  }}
                  aria-hidden="true"
                />

                <div className="relative flex items-start justify-between gap-4">
                  <div>
                    <div className="text-[11px] tracking-[0.24em] uppercase text-[#d4af61]">
                      Official Brand Crest
                    </div>
                    <div className="mt-1 font-display text-2xl font-semibold text-[#f5efe6]">
                      Unikaa™ 3D Medallion
                    </div>
                  </div>
                  <div className="shrink-0 -mt-2 -mr-2">
                    <RotatingTextBadge onClick={() => scrollToSection('booking')} />
                  </div>
                </div>

                {/* Exact Unaltered 3D Moving Logo Centerpiece */}
                <div className="relative my-8 flex flex-col items-center text-center">
                  <UnikaaLogoMark
                    variant="hero3d"
                    className="w-44 h-44 sm:w-52 sm:h-52"
                  />
                  <div className="mt-5 text-[11px] tracking-[0.3em] uppercase text-[#d88c9a]">
                    Unisex Family Salon · Madurai
                  </div>
                </div>

                {/* Authentic IG Origin Reference Card */}
                <div className="relative rounded-xl border border-[#d4af61]/18 bg-[#09080c]/85 p-3.5 flex items-center gap-3.5">
                  <div className="w-12 h-14 rounded-lg overflow-hidden border border-[#d4af61]/25 bg-[#15121c] shrink-0 flex items-center justify-center">
                    {!igImageError ? (
                      <img
                        src="/assets/aistudio/WhatsApp_Image_2026-12-13_at_1.43.10_PM_17def13b.jpeg"
                        alt="Unikaa Beauty Salon Instagram profile reference"
                        referrerPolicy="no-referrer"
                        onError={() => setIgImageError(true)}
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <Instagram className="w-5 h-5 text-[#d4af61]" aria-hidden="true" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-[#edd294]">
                      <Sparkles className="w-3 h-3 shrink-0" aria-hidden="true" />
                      <span className="truncate">Official Instagram Profile</span>
                    </div>
                    <p className="mt-0.5 text-xs text-[#a69ea8] truncate">
                      {SALON_CONFIG.brand.instagramHandle}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#a69ea8]/80 flex items-center gap-1 truncate">
                      <MapPin className="w-3 h-3 text-[#d88c9a] shrink-0" aria-hidden="true" />
                      <span>Near Chennai Hot Puffs, Madurai</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* MARQUEE RIBBON */}
        <div
          className="relative z-10 border-y border-[#d4af61]/18 bg-[#0d0b12]/90 py-3.5 overflow-hidden"
          aria-hidden="true"
        >
          <div className="animate-marquee">
            {[...marqueeItems, ...marqueeItems].map((item, idx) => (
              <div
                key={`${item}-${idx}`}
                className="inline-flex items-center gap-6 px-6 text-xs sm:text-sm tracking-[0.18em] uppercase text-[#edd294] whitespace-nowrap"
              >
                <span>{item}</span>
                <span className="text-[#d88c9a]">◆</span>
              </div>
            ))}
          </div>
        </div>

        {/* SERVICES MENU */}
        <ServicesSection onSelectServiceForBooking={handleSelectServiceForBooking} />

        {/* CHRISTMAS / NEW YEAR 60% OFF BANNER */}
        <FestiveBanner onClaimFestiveOffer={handleSelectServiceForBooking} />

        {/* SALON INSIGHTS & ANIMATED CHARTS */}
        <InsightsChartsSection />

        {/* 4-STEP SLOT BOOKING ENGINE */}
        <BookingSection
          selectedServiceId={selectedServiceId}
          onChangeServiceId={setSelectedServiceId}
          bookedSlotsMap={bookedSlotsMap}
          onConfirmBooking={handleConfirmBooking}
          latestBooking={latestBooking}
        />

        {/* CONTACT CARDS & QUIET FOOTER */}
        <ContactSection />
      </main>

      {/* STICKY MOBILE ACTION BAR */}
      <MobileActionBar onBookClick={() => scrollToSection('booking')} />

      {/* FLOATING UNIKAA CONCIERGE CHATBOT */}
      <UnikaaConciergeChat
        bookedSlotsMap={bookedSlotsMap}
        onConfirmBooking={handleConfirmBooking}
      />
    </div>
  );
}
