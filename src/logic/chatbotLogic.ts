/**
 * ============================================================================
 * UNIKAA CONCIERGE — RULE-BASED CHATBOT ENGINE (PHASE 1 DEMO)
 * ============================================================================
 * Scripted step-by-step concierge that guides guests through:
 *   1. Service selection
 *   2. Date selection
 *   3. Available time slot selection (respecting live booked slots!)
 *   4. Guest Name
 *   5. Guest Phone -> Instant Booking Confirmation
 * Also responds gracefully to pricing, address, offer, and Tamil greetings.
 *
 * PHASE 2 MIGRATION NOTE:
 * Replace `processConciergeMessage` with a call to `/api/concierge` backed by
 * Gemini API (bilingual Tamil + English) + real-time Firestore slot tools.
 */

import { BookingRecord, SALON_CONFIG } from '../config/salonConfig';
import {
  createBookingRecord,
  formatInr,
  getAvailableSlotsForDate,
  validateBookingInput,
} from './bookingLogic';

export type ConciergeStep =
  | 'idle'
  | 'awaiting_service'
  | 'awaiting_date'
  | 'awaiting_time'
  | 'awaiting_name'
  | 'awaiting_phone'
  | 'completed';

export interface ChatMessage {
  id: string;
  sender: 'concierge' | 'user';
  text: string;
  quickReplies?: string[];
  bookingReceipt?: BookingRecord;
}

export interface ConciergeState {
  step: ConciergeStep;
  draftServiceId?: string;
  draftDateIso?: string;
  draftTimeSlot?: string;
  draftName?: string;
  messages: ChatMessage[];
}

function makeId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function createInitialConciergeState(): ConciergeState {
  return {
    step: 'idle',
    messages: [
      {
        id: makeId(),
        sender: 'concierge',
        text: `Vanakkam & welcome to Unikaa Beauty Family Salon, Sikkandar Chavadi. I can book your slot in under a minute or share festive prices. How may I assist you today?`,
        quickReplies: [
          'Book an Appointment',
          'Christmas 60% Offer',
          'View Price Menu',
          'Location & Hours',
        ],
      },
    ],
  };
}

function matchServiceFromText(input: string) {
  const q = input.toLowerCase();
  if (q.includes('cut') || q.includes('399')) {
    return SALON_CONFIG.services.find((s) => s.id === 'hair-cut');
  }
  if (q.includes('straight') || q.includes('smooth') || q.includes('3999') || q.includes('3,999')) {
    return SALON_CONFIG.services.find((s) => s.id === 'straightening-smoothening');
  }
  if (q.includes('keratin')) {
    return SALON_CONFIG.services.find((s) => s.id === 'keratin-treatment');
  }
  if (q.includes('botox')) {
    return SALON_CONFIG.services.find((s) => s.id === 'hair-botox');
  }
  if (q.includes('facial') || q.includes('glow')) {
    return SALON_CONFIG.services.find((s) => s.id === 'luxe-facial');
  }
  if (q.includes('bridal') || q.includes('makeup') || q.includes('makeover')) {
    return SALON_CONFIG.services.find((s) => s.id === 'bridal-makeover');
  }
  if (q.includes('men') || q.includes('beard') || q.includes('groom')) {
    return SALON_CONFIG.services.find((s) => s.id === 'mens-executive-grooming');
  }
  if (q.includes('spa') || q.includes('detox')) {
    return SALON_CONFIG.services.find((s) => s.id === 'family-hair-spa');
  }

  return SALON_CONFIG.services.find(
    (s) =>
      s.name.toLowerCase().includes(q) ||
      q.includes(s.name.toLowerCase())
  );
}

function matchDateFromText(input: string) {
  const q = input.toLowerCase().trim();
  return SALON_CONFIG.upcomingDates.find(
    (d) =>
      d.fullLabel.toLowerCase() === q ||
      d.dayLabel.toLowerCase() === q ||
      d.dateLabel.toLowerCase() === q ||
      q.includes(d.dateLabel.toLowerCase()) ||
      q.includes(d.dayLabel.toLowerCase())
  );
}

function getServiceQuickReplies(): string[] {
  return [
    'Signature Hair Cut (₹399)',
    'Straightening / Smoothening (₹3,999)',
    'Luxury Keratin (₹4,999)',
    'Hair Botox (₹4,999)',
    'Luxe Facial (₹1,499)',
    'Bridal Makeover (₹14,999)',
  ];
}

function getDateQuickReplies(): string[] {
  return SALON_CONFIG.upcomingDates.slice(0, 5).map((d) => d.fullLabel);
}

function getAvailableTimeQuickReplies(
  dateIso: string,
  bookedSlotsMap: Record<string, string[]>
): string[] {
  return getAvailableSlotsForDate(dateIso, bookedSlotsMap)
    .filter((s) => !s.isBooked)
    .map((s) => s.time);
}

/**
 * Pure state-transition handler for every user message or quick-reply click.
 * Returns the updated ConciergeState plus any newly confirmed BookingRecord.
 */
export function processConciergeMessage(params: {
  userText: string;
  state: ConciergeState;
  bookedSlotsMap: Record<string, string[]>;
}): {
  nextState: ConciergeState;
  newBooking?: { record: BookingRecord; nextBookedMap: Record<string, string[]> };
} {
  const trimmed = params.userText.trim();
  if (!trimmed) {
    return { nextState: params.state };
  }

  const userMsg: ChatMessage = {
    id: makeId(),
    sender: 'user',
    text: trimmed,
  };

  const q = trimmed.toLowerCase();
  const baseMessages = [...params.state.messages, userMsg];

  // Global reset or start-over intents
  if (q === 'restart' || q === 'start over' || q === 'book another slot') {
    return {
      nextState: {
        step: 'awaiting_service',
        messages: [
          ...baseMessages,
          {
            id: makeId(),
            sender: 'concierge',
            text: 'Certainly. Which service would you like to reserve today?',
            quickReplies: getServiceQuickReplies(),
          },
        ],
      },
    };
  }

  // Informational shortcuts when not mid-input for name/phone
  if (params.state.step !== 'awaiting_name' && params.state.step !== 'awaiting_phone') {
    if (q.includes('location') || q.includes('address') || q.includes('where') || q.includes('hour')) {
      return {
        nextState: {
          ...params.state,
          messages: [
            ...baseMessages,
            {
              id: makeId(),
              sender: 'concierge',
              text: `We are located at ${SALON_CONFIG.brand.address}. Open daily ${SALON_CONFIG.brand.hours}. Call or WhatsApp ${SALON_CONFIG.brand.phoneDisplay}.`,
              quickReplies: ['Book an Appointment', 'View Price Menu'],
            },
          ],
        },
      };
    }

    if (q.includes('offer') || q.includes('60%') || q.includes('christmas') || q.includes('new year')) {
      return {
        nextState: {
          ...params.state,
          messages: [
            ...baseMessages,
            {
              id: makeId(),
              sender: 'concierge',
              text: `Our Christmas & New Year Reserve features up to 60% OFF — including Straightening / Smoothening at just ₹3,999 (regularly ₹9,999). Would you like to lock in a festive slot?`,
              quickReplies: [
                'Straightening / Smoothening (₹3,999)',
                'Book an Appointment',
                'View Price Menu',
              ],
            },
          ],
        },
      };
    }

    if (q.includes('price') || q.includes('menu') || q.includes('rate')) {
      const summary = SALON_CONFIG.services
        .slice(0, 6)
        .map((s) => `• ${s.name}: ${formatInr(s.priceInr)}`)
        .join('\n');
      return {
        nextState: {
          ...params.state,
          step: 'awaiting_service',
          messages: [
            ...baseMessages,
            {
              id: makeId(),
              sender: 'concierge',
              text: `Here are our signature salon tariffs:\n${summary}\n\nTap any service below to begin booking:`,
              quickReplies: getServiceQuickReplies(),
            },
          ],
        },
      };
    }
  }

  // Step 1: Idle or awaiting service
  if (params.state.step === 'idle' || params.state.step === 'completed') {
    const matched = matchServiceFromText(trimmed);
    if (matched) {
      return {
        nextState: {
          step: 'awaiting_date',
          draftServiceId: matched.id,
          messages: [
            ...baseMessages,
            {
              id: makeId(),
              sender: 'concierge',
              text: `Excellent choice — ${matched.name} (${formatInr(matched.priceInr)}, approx. ${matched.durationMins} mins). Which date works best for you?`,
              quickReplies: getDateQuickReplies(),
            },
          ],
        },
      };
    }

    return {
      nextState: {
        step: 'awaiting_service',
        messages: [
          ...baseMessages,
          {
            id: makeId(),
            sender: 'concierge',
            text: 'Vanakkam! Let us reserve your visit at Unikaa. Which treatment or style would you like to book?',
            quickReplies: getServiceQuickReplies(),
          },
        ],
      },
    };
  }

  if (params.state.step === 'awaiting_service') {
    const matched = matchServiceFromText(trimmed);
    if (!matched) {
      return {
        nextState: {
          ...params.state,
          messages: [
            ...baseMessages,
            {
              id: makeId(),
              sender: 'concierge',
              text: 'Please choose one of our salon services below so I can check stylist availability.',
              quickReplies: getServiceQuickReplies(),
            },
          ],
        },
      };
    }

    return {
      nextState: {
        ...params.state,
        step: 'awaiting_date',
        draftServiceId: matched.id,
        messages: [
          ...baseMessages,
          {
            id: makeId(),
            sender: 'concierge',
            text: `Great — ${matched.name} (${formatInr(matched.priceInr)}). Which day would you prefer to visit our Sikkandar Chavadi studio?`,
            quickReplies: getDateQuickReplies(),
          },
        ],
      },
    };
  }

  // Step 2: Awaiting Date
  if (params.state.step === 'awaiting_date') {
    const matchedDate = matchDateFromText(trimmed);
    if (!matchedDate) {
      return {
        nextState: {
          ...params.state,
          messages: [
            ...baseMessages,
            {
              id: makeId(),
              sender: 'concierge',
              text: 'Please tap one of the upcoming dates below to see open appointment slots.',
              quickReplies: getDateQuickReplies(),
            },
          ],
        },
      };
    }

    const openTimes = getAvailableTimeQuickReplies(matchedDate.iso, params.bookedSlotsMap);
    if (openTimes.length === 0) {
      return {
        nextState: {
          ...params.state,
          messages: [
            ...baseMessages,
            {
              id: makeId(),
              sender: 'concierge',
              text: `${matchedDate.fullLabel} is currently full. Please select another date below.`,
              quickReplies: getDateQuickReplies(),
            },
          ],
        },
      };
    }

    return {
      nextState: {
        ...params.state,
        step: 'awaiting_time',
        draftDateIso: matchedDate.iso,
        messages: [
          ...baseMessages,
          {
            id: makeId(),
            sender: 'concierge',
            text: `Open slots on ${matchedDate.fullLabel} (already-booked slots are hidden). Please select your preferred time:`,
            quickReplies: openTimes,
          },
        ],
      },
    };
  }

  // Step 3: Awaiting Time
  if (params.state.step === 'awaiting_time') {
    const dateIso = params.state.draftDateIso ?? SALON_CONFIG.upcomingDates[0].iso;
    const allSlots = getAvailableSlotsForDate(dateIso, params.bookedSlotsMap);
    const matchedSlot = allSlots.find(
      (s) => s.time.toLowerCase() === trimmed.toLowerCase() || trimmed.toLowerCase().includes(s.time.toLowerCase())
    );

    if (!matchedSlot) {
      const openTimes = allSlots.filter((s) => !s.isBooked).map((s) => s.time);
      return {
        nextState: {
          ...params.state,
          messages: [
            ...baseMessages,
            {
              id: makeId(),
              sender: 'concierge',
              text: 'Please tap one of the available time slots below.',
              quickReplies: openTimes,
            },
          ],
        },
      };
    }

    if (matchedSlot.isBooked) {
      const openTimes = allSlots.filter((s) => !s.isBooked).map((s) => s.time);
      return {
        nextState: {
          ...params.state,
          messages: [
            ...baseMessages,
            {
              id: makeId(),
              sender: 'concierge',
              text: `${matchedSlot.time} is already reserved. Please pick one of these open slots:`,
              quickReplies: openTimes,
            },
          ],
        },
      };
    }

    return {
      nextState: {
        ...params.state,
        step: 'awaiting_name',
        draftTimeSlot: matchedSlot.time,
        messages: [
          ...baseMessages,
          {
            id: makeId(),
            sender: 'concierge',
            text: `${matchedSlot.time} is held for you. May I have your full name for the reservation?`,
          },
        ],
      },
    };
  }

  // Step 4: Awaiting Guest Name
  if (params.state.step === 'awaiting_name') {
    if (trimmed.length < 2) {
      return {
        nextState: {
          ...params.state,
          messages: [
            ...baseMessages,
            {
              id: makeId(),
              sender: 'concierge',
              text: 'Please share your name (at least 2 characters) so our stylist team can greet you.',
            },
          ],
        },
      };
    }

    return {
      nextState: {
        ...params.state,
        step: 'awaiting_phone',
        draftName: trimmed,
        messages: [
          ...baseMessages,
          {
            id: makeId(),
            sender: 'concierge',
            text: `Thank you, ${trimmed}. Finally, please enter your 10-digit WhatsApp or mobile number to confirm your slot.`,
          },
        ],
      },
    };
  }

  // Step 5: Awaiting Phone -> Complete Booking
  if (params.state.step === 'awaiting_phone') {
    const check = validateBookingInput(params.state.draftName ?? '', trimmed);
    if (!check.valid) {
      return {
        nextState: {
          ...params.state,
          messages: [
            ...baseMessages,
            {
              id: makeId(),
              sender: 'concierge',
              text: check.error ?? 'Please enter a valid 10-digit mobile number.',
            },
          ],
        },
      };
    }

    const result = createBookingRecord({
      serviceId: params.state.draftServiceId ?? SALON_CONFIG.services[0].id,
      dateIso: params.state.draftDateIso ?? SALON_CONFIG.upcomingDates[0].iso,
      timeSlot: params.state.draftTimeSlot ?? SALON_CONFIG.timeSlots[0],
      customerName: params.state.draftName ?? 'Guest',
      customerPhone: trimmed,
      source: 'concierge-chat',
      currentBookedMap: params.bookedSlotsMap,
    });

    return {
      newBooking: result,
      nextState: {
        step: 'completed',
        messages: [
          ...baseMessages,
          {
            id: makeId(),
            sender: 'concierge',
            text: `Your appointment at Unikaa Beauty Family Salon is confirmed! We look forward to welcoming you at N.P Towers #16, Sikkandar Chavadi.`,
            bookingReceipt: result.record,
            quickReplies: ['Book Another Slot', 'Location & Hours'],
          },
        ],
      },
    };
  }

  return { nextState: params.state };
}
