import React, { useEffect, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  MessageCircle,
  Scissors,
  User,
} from 'lucide-react';
import { BookingRecord, SALON_CONFIG } from '../config/salonConfig';
import {
  buildWhatsAppBookingUrl,
  createBookingRecord,
  findServiceById,
  formatInr,
  getAvailableSlotsForDate,
  validateBookingInput,
} from '../logic/bookingLogic';
import { MagneticShimmerButton, RevealSection } from './LuxuryPrimitives';

interface BookingSectionProps {
  selectedServiceId: string;
  onChangeServiceId: (id: string) => void;
  bookedSlotsMap: Record<string, string[]>;
  onConfirmBooking: (record: BookingRecord, nextBookedMap: Record<string, string[]>) => void;
  latestBooking: BookingRecord | null;
}

export const BookingSection: React.FC<BookingSectionProps> = ({
  selectedServiceId,
  onChangeServiceId,
  bookedSlotsMap,
  onConfirmBooking,
  latestBooking,
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedDateIso, setSelectedDateIso] = useState<string>(
    SALON_CONFIG.upcomingDates[0].iso
  );
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('');
  const [customerName, setCustomerName] = useState<string>('');
  const [customerPhone, setCustomerPhone] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [submittedRecord, setSubmittedRecord] = useState<BookingRecord | null>(null);

  // If external service card or banner selects a service, sync smoothly
  useEffect(() => {
    if (selectedServiceId && submittedRecord) {
      setSubmittedRecord(null);
      setStep(2);
    }
  }, [selectedServiceId]);

  const activeService = findServiceById(selectedServiceId) ?? SALON_CONFIG.services[0];
  const slotsForSelectedDate = getAvailableSlotsForDate(selectedDateIso, bookedSlotsMap);
  const selectedDateObj =
    SALON_CONFIG.upcomingDates.find((d) => d.iso === selectedDateIso) ??
    SALON_CONFIG.upcomingDates[0];

  // Clear selected time if it gets booked via Chatbot while user is browsing
  useEffect(() => {
    if (selectedTimeSlot) {
      const slot = slotsForSelectedDate.find((s) => s.time === selectedTimeSlot);
      if (slot?.isBooked) {
        setSelectedTimeSlot('');
      }
    }
  }, [bookedSlotsMap, selectedDateIso, selectedTimeSlot, slotsForSelectedDate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!selectedTimeSlot) {
      setErrorMsg('Please select an available time slot in Step 3.');
      setStep(3);
      return;
    }

    const validation = validateBookingInput(customerName, customerPhone);
    if (!validation.valid) {
      setErrorMsg(validation.error ?? 'Please check your contact details.');
      return;
    }

    const { record, nextBookedMap } = createBookingRecord({
      serviceId: activeService.id,
      dateIso: selectedDateIso,
      timeSlot: selectedTimeSlot,
      customerName,
      customerPhone,
      notes,
      source: 'booking-form',
      currentBookedMap: bookedSlotsMap,
    });

    onConfirmBooking(record, nextBookedMap);
    setSubmittedRecord(record);
    setSelectedTimeSlot('');
    setCustomerName('');
    setCustomerPhone('');
    setNotes('');
  };

  const stepLabels = [
    { num: 1 as const, label: 'Service', icon: Scissors },
    { num: 2 as const, label: 'Date', icon: Calendar },
    { num: 3 as const, label: 'Time Slot', icon: Clock },
    { num: 4 as const, label: 'Your Details', icon: User },
  ];

  const displayReceipt = submittedRecord;

  return (
    <section id="booking" className="relative z-10 py-20 sm:py-24 px-4 sm:px-8 max-w-6xl mx-auto">
      <RevealSection>
        <div className="space-y-3 max-w-2xl border-b border-[#d4af61]/15 pb-8">
          <p className="text-xs tracking-[0.25em] uppercase text-[#d4af61]">
            03. Instant Slot Reservation
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#f5efe6] text-balance leading-tight">
            Book Your Chair in 4 Steps
          </h2>
          <p className="text-sm sm:text-base text-[#a69ea8] leading-relaxed">
            Pre-booked slots are locked automatically. Try reserving a slot here or through the
            Unikaa Concierge assistant — both stay synchronized in real time.
          </p>
        </div>
      </RevealSection>

      <RevealSection delay={0.08}>
        <div className="mt-10 rounded-2xl border border-[#d4af61]/22 bg-[#110f17]/95 p-5 sm:p-8 lg:p-10">
          {/* 4-Step Progress Stepper */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pb-7 border-b border-[#d4af61]/14">
            {stepLabels.map((item) => {
              const Icon = item.icon;
              const isCurrent = step === item.num && !displayReceipt;
              const isDone = step > item.num || Boolean(displayReceipt);
              return (
                <button
                  key={item.num}
                  type="button"
                  onClick={() => {
                    setSubmittedRecord(null);
                    setStep(item.num);
                  }}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 text-left border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#d4af61] ${
                    isCurrent
                      ? 'border-[#d4af61] bg-[#1b1624] text-[#f5efe6]'
                      : isDone
                        ? 'border-[#d4af61]/30 bg-[#15121d] text-[#edd294]'
                        : 'border-[#d4af61]/10 bg-[#0d0b12] text-[#a69ea8] hover:text-[#f5efe6]'
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium tabular-nums shrink-0 ${
                      isCurrent
                        ? 'bg-[#d4af61] text-[#07060a]'
                        : isDone
                          ? 'bg-[#d4af61]/20 text-[#edd294]'
                          : 'bg-[#1d1927] text-[#a69ea8]'
                    }`}
                  >
                    {item.num}
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-medium flex items-center gap-1.5 whitespace-nowrap">
                      <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span className="truncate">{item.label}</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Confirmed Demo Receipt View */}
          {displayReceipt ? (
            <div className="py-8 max-w-xl mx-auto text-center space-y-6">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#d4af61]/15 border border-[#d4af61]/40 text-[#edd294]">
                <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
              </div>

              <div className="space-y-2">
                <p className="text-xs tracking-[0.22em] uppercase text-[#d4af61]">
                  Demo Booking Confirmed · {displayReceipt.id}
                </p>
                <h3 className="font-display text-3xl sm:text-4xl font-semibold text-[#f5efe6]">
                  We Look Forward to Seeing You, {displayReceipt.customerName}
                </h3>
                <p className="text-sm text-[#a69ea8]">
                  Your selected time slot is now marked as Booked across the calendar and concierge.
                </p>
              </div>

              <div className="rounded-xl border border-[#d4af61]/22 bg-[#09080c] p-5 text-left space-y-3 text-sm">
                <div className="flex justify-between gap-4 border-b border-[#d4af61]/10 pb-2.5">
                  <span className="text-[#a69ea8]">Service</span>
                  <span className="text-[#f5efe6] font-medium text-right">
                    {displayReceipt.serviceName}
                  </span>
                </div>
                <div className="flex justify-between gap-4 border-b border-[#d4af61]/10 pb-2.5">
                  <span className="text-[#a69ea8]">Schedule</span>
                  <span className="text-[#edd294] font-medium tabular-nums">
                    {displayReceipt.dateLabel} · {displayReceipt.timeSlot}
                  </span>
                </div>
                <div className="flex justify-between gap-4 border-b border-[#d4af61]/10 pb-2.5">
                  <span className="text-[#a69ea8]">Estimated Tariff</span>
                  <span className="text-[#edd294] font-semibold tabular-nums">
                    {formatInr(displayReceipt.priceInr)}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#a69ea8]">Contact</span>
                  <span className="text-[#f5efe6] tabular-nums">{displayReceipt.customerPhone}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <a
                  href={buildWhatsAppBookingUrl(displayReceipt)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-shimmer w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#c89f4c] via-[#e2c27a] to-[#d4af61] px-6 py-3 text-sm font-medium text-[#07060a] whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Send Slip to WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedRecord(null);
                    setStep(1);
                  }}
                  className="w-full sm:w-auto rounded-lg border border-[#d4af61]/35 px-6 py-3 text-sm text-[#f5efe6] hover:border-[#d4af61] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Book Another Slot
                </button>
              </div>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Main Active Step Area */}
              <div className="lg:col-span-8">
                {/* STEP 1: SERVICE */}
                {step === 1 && (
                  <div className="space-y-5">
                    <h3 className="font-display text-2xl font-semibold text-[#f5efe6]">
                      Step 1 — Choose Your Treatment or Style
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {SALON_CONFIG.services.map((srv) => {
                        const chosen = srv.id === activeService.id;
                        return (
                          <button
                            key={srv.id}
                            type="button"
                            onClick={() => {
                              onChangeServiceId(srv.id);
                              setStep(2);
                            }}
                            className={`rounded-xl border p-4 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#d4af61] ${
                              chosen
                                ? 'border-[#d4af61] bg-[#1b1625]'
                                : 'border-[#d4af61]/15 bg-[#0c0a10] hover:border-[#d4af61]/45'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div>
                                <div className="text-xs text-[#a69ea8]">
                                  {srv.category} · {srv.durationMins} mins
                                </div>
                                <div className="mt-1 font-medium text-sm text-[#f5efe6]">
                                  {srv.name}
                                </div>
                              </div>
                              <div className="font-display text-xl font-semibold text-[#edd294] tabular-nums shrink-0">
                                {formatInr(srv.priceInr)}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* STEP 2: DATE */}
                {step === 2 && (
                  <div className="space-y-5">
                    <h3 className="font-display text-2xl font-semibold text-[#f5efe6]">
                      Step 2 — Select Preferred Date
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {SALON_CONFIG.upcomingDates.map((d) => {
                        const chosen = d.iso === selectedDateIso;
                        const openCount = getAvailableSlotsForDate(d.iso, bookedSlotsMap).filter(
                          (s) => !s.isBooked
                        ).length;
                        return (
                          <button
                            key={d.iso}
                            type="button"
                            onClick={() => {
                              setSelectedDateIso(d.iso);
                              setSelectedTimeSlot('');
                              setStep(3);
                            }}
                            className={`rounded-xl border p-4 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#d4af61] ${
                              chosen
                                ? 'border-[#d4af61] bg-[#1b1625]'
                                : 'border-[#d4af61]/15 bg-[#0c0a10] hover:border-[#d4af61]/45'
                            }`}
                          >
                            <div className="text-xs text-[#d88c9a] uppercase tracking-wider">
                              {d.dayLabel}
                            </div>
                            <div className="mt-1 font-display text-2xl font-semibold text-[#f5efe6] tabular-nums">
                              {d.dateLabel}
                            </div>
                            <div className="mt-1.5 text-xs text-[#a69ea8] tabular-nums">
                              {openCount} slots open
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* STEP 3: TIME SLOT */}
                {step === 3 && (
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-2xl font-semibold text-[#f5efe6]">
                        Step 3 — Available Slots for {selectedDateObj.fullLabel}
                      </h3>
                      <span className="text-xs text-[#a69ea8]">
                        Disabled slots are already reserved
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {slotsForSelectedDate.map((slot) => {
                        const chosen = selectedTimeSlot === slot.time;
                        return (
                          <button
                            key={slot.time}
                            type="button"
                            disabled={slot.isBooked}
                            aria-disabled={slot.isBooked}
                            onClick={() => {
                              setSelectedTimeSlot(slot.time);
                              setStep(4);
                            }}
                            className={`rounded-xl border px-4 py-3.5 text-center transition-colors focus-visible:outline-2 focus-visible:outline-[#d4af61] ${
                              slot.isBooked
                                ? 'border-[#a69ea8]/12 bg-[#0a090e] text-[#a69ea8]/45 cursor-not-allowed'
                                : chosen
                                  ? 'border-[#d4af61] bg-[#d4af61] text-[#07060a] cursor-pointer'
                                  : 'border-[#d4af61]/20 bg-[#0c0a10] text-[#f5efe6] hover:border-[#d4af61] cursor-pointer'
                            }`}
                          >
                            <div className="text-sm font-medium tabular-nums">{slot.time}</div>
                            <div
                              className={`mt-1 text-[11px] tracking-wide uppercase ${
                                slot.isBooked
                                  ? 'text-[#d88c9a]/70'
                                  : chosen
                                    ? 'text-[#07060a]/80'
                                    : 'text-[#d4af61]'
                              }`}
                            >
                              {slot.isBooked ? 'Booked' : chosen ? 'Selected' : 'Available'}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* STEP 4: GUEST DETAILS */}
                {step === 4 && (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <h3 className="font-display text-2xl font-semibold text-[#f5efe6]">
                      Step 4 — Guest Contact Details
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <label className="block space-y-1.5">
                        <span className="text-xs text-[#a69ea8]">Full Name *</span>
                        <input
                          type="text"
                          required
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder="e.g. Karthik / Priya"
                          className="w-full rounded-xl border border-[#d4af61]/22 bg-[#09080c] px-4 py-3 text-sm text-[#f5efe6] placeholder:text-[#a69ea8]/50 focus:border-[#d4af61] focus:outline-none"
                        />
                      </label>

                      <label className="block space-y-1.5">
                        <span className="text-xs text-[#a69ea8]">WhatsApp / Mobile Number *</span>
                        <input
                          type="tel"
                          required
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          placeholder="e.g. 98765 43210"
                          className="w-full rounded-xl border border-[#d4af61]/22 bg-[#09080c] px-4 py-3 text-sm text-[#f5efe6] placeholder:text-[#a69ea8]/50 focus:border-[#d4af61] focus:outline-none tabular-nums"
                        />
                      </label>
                    </div>

                    <label className="block space-y-1.5">
                      <span className="text-xs text-[#a69ea8]">
                        Style Notes or Stylist Preference (Optional)
                      </span>
                      <input
                        type="text"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="e.g. Layer cut, festive smoothening consultation"
                        className="w-full rounded-xl border border-[#d4af61]/22 bg-[#09080c] px-4 py-3 text-sm text-[#f5efe6] placeholder:text-[#a69ea8]/50 focus:border-[#d4af61] focus:outline-none"
                      />
                    </label>

                    {errorMsg && (
                      <p className="text-xs text-[#d88c9a]" role="alert">
                        {errorMsg}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <MagneticShimmerButton type="submit">
                        <span>Confirm Demo Appointment</span>
                      </MagneticShimmerButton>
                      <button
                        type="button"
                        onClick={() => setStep(3)}
                        className="rounded-lg border border-[#d4af61]/25 px-5 py-3 text-sm text-[#a69ea8] hover:text-[#f5efe6] cursor-pointer"
                      >
                        Change Time
                      </button>
                    </div>
                  </form>
                )}
              </div>

              {/* Right Summary Column */}
              <aside className="lg:col-span-4 rounded-xl border border-[#d4af61]/18 bg-[#0a080e] p-6 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="text-xs tracking-[0.2em] uppercase text-[#d4af61]">
                    Reservation Summary
                  </div>

                  <div className="space-y-3 text-sm">
                    <div className="pb-3 border-b border-[#d4af61]/12">
                      <div className="text-xs text-[#a69ea8]">Selected Service</div>
                      <div className="mt-0.5 font-medium text-[#f5efe6]">{activeService.name}</div>
                      <div className="mt-1 font-display text-2xl font-semibold text-[#edd294] tabular-nums">
                        {formatInr(activeService.priceInr)}
                      </div>
                    </div>

                    <div className="pb-3 border-b border-[#d4af61]/12 flex justify-between gap-2">
                      <span className="text-[#a69ea8]">Date</span>
                      <span className="text-[#f5efe6] font-medium tabular-nums">
                        {selectedDateObj.fullLabel}
                      </span>
                    </div>

                    <div className="pb-3 border-b border-[#d4af61]/12 flex justify-between gap-2">
                      <span className="text-[#a69ea8]">Time Slot</span>
                      <span className="text-[#edd294] font-medium tabular-nums">
                        {selectedTimeSlot || 'Choose in Step 3'}
                      </span>
                    </div>

                    <div className="flex justify-between gap-2">
                      <span className="text-[#a69ea8]">Studio</span>
                      <span className="text-[#f5efe6] text-right">
                        {SALON_CONFIG.brand.locality}, Madurai
                      </span>
                    </div>
                  </div>
                </div>

                <div className="text-xs text-[#a69ea8] leading-relaxed">
                  Demo Mode: No advance payment needed. Reservations immediately reflect in the slot
                  grid and Unikaa Concierge chat.
                </div>
              </aside>
            </div>
          )}
        </div>
      </RevealSection>
    </section>
  );
};
