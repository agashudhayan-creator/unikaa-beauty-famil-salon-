/**
 * ============================================================================
 * BOOKING ENGINE FUNCTIONS (PHASE 1 DEMO — PURE CLIENT STATE)
 * ============================================================================
 * Isolated booking utilities so PHASE 2 can swap in Firestore reads/writes,
 * server-side conflict locking, and automated WhatsApp Cloud API confirmations
 * without changing any component layout.
 */

import { BookingRecord, SALON_CONFIG, SalonService } from '../config/salonConfig';

export interface SlotStatus {
  time: string;
  isBooked: boolean;
}

export interface BookingValidationResult {
  valid: boolean;
  error?: string;
}

/**
 * Checks whether a specific date + time slot is already reserved.
 * PHASE 2 SWAP: Query live Firestore `appointments` collection here.
 */
export function isSlotBooked(
  dateIso: string,
  timeSlot: string,
  bookedSlotsMap: Record<string, string[]>
): boolean {
  const bookedForDay = bookedSlotsMap[dateIso] ?? [];
  return bookedForDay.includes(timeSlot);
}

/**
 * Returns every configured time slot for a chosen date with its booking status.
 */
export function getAvailableSlotsForDate(
  dateIso: string,
  bookedSlotsMap: Record<string, string[]>
): SlotStatus[] {
  return SALON_CONFIG.timeSlots.map((time) => ({
    time,
    isBooked: isSlotBooked(dateIso, time, bookedSlotsMap),
  }));
}

/**
 * Finds a service object by ID or fuzzy keyword match.
 */
export function findServiceById(serviceId: string): SalonService | undefined {
  return SALON_CONFIG.services.find((s) => s.id === serviceId);
}

/**
 * Formats Indian Rupee amounts cleanly with tabular clarity.
 */
export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

/**
 * Validates customer name and Indian mobile/WhatsApp number before booking.
 */
export function validateBookingInput(
  customerName: string,
  customerPhone: string
): BookingValidationResult {
  const trimmedName = customerName.trim();
  const digits = customerPhone.replace(/\D/g, '');

  if (trimmedName.length < 2) {
    return { valid: false, error: 'Please enter your name (at least 2 characters).' };
  }

  // Accepts 10-digit Indian numbers or 12-digit numbers prefixed with 91
  const normalized = digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;
  if (normalized.length !== 10 || !/^[6-9]\d{9}$/.test(normalized)) {
    return {
      valid: false,
      error: 'Please enter a valid 10-digit mobile or WhatsApp number.',
    };
  }

  return { valid: true };
}

/**
 * Creates a confirmed demo booking record and returns both the record
 * and the updated booked-slots map.
 * PHASE 2 SWAP: Persist to Firestore & trigger WhatsApp confirmation webhook.
 */
export function createBookingRecord(params: {
  serviceId: string;
  dateIso: string;
  timeSlot: string;
  customerName: string;
  customerPhone: string;
  notes?: string;
  source: 'booking-form' | 'concierge-chat';
  currentBookedMap: Record<string, string[]>;
}): { record: BookingRecord; nextBookedMap: Record<string, string[]> } {
  const service = findServiceById(params.serviceId) ?? SALON_CONFIG.services[0];
  const dateObj =
    SALON_CONFIG.upcomingDates.find((d) => d.iso === params.dateIso) ??
    SALON_CONFIG.upcomingDates[0];

  const cleanDigits = params.customerPhone.replace(/\D/g, '');
  const formattedPhone =
    cleanDigits.length === 10
      ? `${cleanDigits.slice(0, 5)} ${cleanDigits.slice(5)}`
      : params.customerPhone.trim();

  const record: BookingRecord = {
    id: `UNK-${Math.floor(1000 + Math.random() * 9000)}`,
    serviceId: service.id,
    serviceName: service.name,
    priceInr: service.priceInr,
    dateIso: dateObj.iso,
    dateLabel: dateObj.fullLabel,
    timeSlot: params.timeSlot,
    customerName: params.customerName.trim(),
    customerPhone: formattedPhone,
    notes: params.notes?.trim() || undefined,
    createdAt: new Date().toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
    }),
    source: params.source,
  };

  const existingDaySlots = params.currentBookedMap[dateObj.iso] ?? [];
  const nextBookedMap: Record<string, string[]> = {
    ...params.currentBookedMap,
    [dateObj.iso]: existingDaySlots.includes(params.timeSlot)
      ? existingDaySlots
      : [...existingDaySlots, params.timeSlot],
  };

  return { record, nextBookedMap };
}

/**
 * Builds a pre-filled WhatsApp click-to-chat URL for instant confirmation.
 */
export function buildWhatsAppBookingUrl(record?: BookingRecord): string {
  const base = `https://wa.me/${SALON_CONFIG.brand.whatsappNumber}`;
  if (!record) {
    const defaultMsg = encodeURIComponent(
      `Hello Unikaa Beauty Family Salon! I would like to inquire about an appointment.`
    );
    return `${base}?text=${defaultMsg}`;
  }

  const msg = encodeURIComponent(
    `Hello Unikaa Beauty Family Salon! I booked a demo appointment:\n` +
      `Ref: ${record.id}\n` +
      `Service: ${record.serviceName} (${formatInr(record.priceInr)})\n` +
      `Date: ${record.dateLabel}\n` +
      `Time: ${record.timeSlot}\n` +
      `Name: ${record.customerName}\n` +
      `Phone: ${record.customerPhone}`
  );
  return `${base}?text=${msg}`;
}
