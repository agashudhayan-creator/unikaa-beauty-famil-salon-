/**
 * ============================================================================
 * UNIKAA BEAUTY FAMILY SALON — CENTRAL CONFIGURATION (PHASE 1 DEMO)
 * ============================================================================
 * All salon identity details, festive promotions, services menu, time slots,
 * sample booked slots, and insight analytics live in this single config object.
 *
 * PHASE 2 MIGRATION NOTE:
 * Replace static `sampleBookedSlots` and `analytics` with live API fetches
 * from Firebase Firestore / backend endpoints without modifying UI components.
 */

export type ServiceCategory = 'All' | 'Hair' | 'Treatments' | 'Skin & Bridal' | 'Men & Family';

export interface SalonService {
  id: string;
  name: string;
  category: Exclude<ServiceCategory, 'All'>;
  priceInr: number;
  originalPriceInr?: number;
  durationMins: number;
  forWhom: 'Unisex' | 'Women' | 'Men' | 'Bridal';
  highlight?: string;
  description: string;
}

export interface DateOption {
  iso: string;       // YYYY-MM-DD
  dayLabel: string;  // e.g. "Sun"
  dateLabel: string; // e.g. "13 Dec"
  fullLabel: string; // e.g. "Sun, 13 Dec"
}

export interface BookingRecord {
  id: string;
  serviceId: string;
  serviceName: string;
  priceInr: number;
  dateIso: string;
  dateLabel: string;
  timeSlot: string;
  customerName: string;
  customerPhone: string;
  notes?: string;
  createdAt: string;
  source: 'booking-form' | 'concierge-chat';
}

function generateUpcomingDates(daysCount = 7): DateOption[] {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const base = new Date();
  const list: DateOption[] = [];

  for (let i = 0; i < daysCount; i++) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    const iso = `${yyyy}-${mm}-${dd}`;
    const dayLabel = i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : days[d.getDay()];
    const dateLabel = `${d.getDate()} ${months[d.getMonth()]}`;
    list.push({
      iso,
      dayLabel,
      dateLabel,
      fullLabel: `${dayLabel}, ${dateLabel}`,
    });
  }
  return list;
}

const UPCOMING_DATES = generateUpcomingDates(7);

export const SALON_CONFIG = {
  brand: {
    name: 'Unikaa Beauty Family Salon',
    shortName: 'Unikaa',
    subBrand: 'Unisex Family Salon',
    tagline: 'Expert Care | Trendy Styles | Luxe Makeovers',
    city: 'Madurai',
    locality: 'Sikkandar Chavadi',
    address:
      'N.P Towers #16, Near Chennai Hot Puffs, Alanganallur Main Road, Sikkandar Chavadi, Madurai 625018',
    hours: '9:30 AM – 9:00 PM · Open All 7 Days',
    phoneDisplay: '70927 70800',
    phoneDial: '+917092770800',
    whatsappNumber: '917092770800',
    instagramHandle: '@unikaabeauty_shikkandarchavadi',
    instagramUrl: 'https://www.instagram.com/unikaabeauty_shikkandarchavadi/',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=N.P+Towers+16+Alanganallur+Main+Road+Sikkandar+Chavadi+Madurai+625018',
  },

  instagramInsights: {
    followers: 2479,
    posts: 466,
    avgRating: 4.9,
    happyFamilies: 1850,
    highlights: [
      'Offers Update',
      'Unikaa Family',
      'Festive Specials',
      'Client Reviews',
      'Boys & Grooming',
    ],
  },

  festiveOffer: {
    season: 'Christmas & New Year Reserve',
    discountHeadline: 'Up to 60% OFF',
    featuredDealTitle: 'Straightening / Smoothening',
    featuredPriceInr: 3999,
    originalPriceInr: 9999,
    subtext:
      'Step into the festive season with mirror-silk hair transformations and luminous skin rituals at N.P Towers, Sikkandar Chavadi.',
    validThrough: 'Limited Festive Slots · T&C Apply',
    featuredServiceId: 'straightening-smoothening',
  },

  services: [
    {
      id: 'hair-cut',
      name: 'Signature Hair Cut & Styling',
      category: 'Hair',
      priceInr: 399,
      originalPriceInr: 650,
      durationMins: 45,
      forWhom: 'Unisex',
      highlight: 'Most Booked',
      description:
        'Precision layered, feather, or tailored taper cuts finished with a nourishing wash and salon blow-dry.',
    },
    {
      id: 'straightening-smoothening',
      name: 'Straightening / Smoothening',
      category: 'Treatments',
      priceInr: 3999,
      originalPriceInr: 9999,
      durationMins: 180,
      forWhom: 'Unisex',
      highlight: '60% OFF Festive Special',
      description:
        'Sleek, frizz-free mirror-gloss transformation crafted for humid Madurai weather with bond-protecting serum.',
    },
    {
      id: 'keratin-treatment',
      name: 'Luxury Keratin Ritual',
      category: 'Treatments',
      priceInr: 4999,
      originalPriceInr: 8999,
      durationMins: 150,
      forWhom: 'Unisex',
      highlight: 'Silky Repair',
      description:
        'Deep protein infusion that restores elasticity, eliminates flyaways, and locks in radiant shine for months.',
    },
    {
      id: 'hair-botox',
      name: 'Hair Botox Therapy',
      category: 'Treatments',
      priceInr: 4999,
      originalPriceInr: 8500,
      durationMins: 150,
      forWhom: 'Unisex',
      highlight: 'Damage Reversal',
      description:
        'Formaldehyde-free restorative collagen & caviar complex to rejuvenate dry, heat-treated, or chemically stressed strands.',
    },
    {
      id: 'luxe-facial',
      name: 'Luxe Gold Radiance Facial',
      category: 'Skin & Bridal',
      priceInr: 1499,
      originalPriceInr: 2499,
      durationMins: 60,
      forWhom: 'Unisex',
      highlight: 'Instant Glow',
      description:
        'Deep pore renewal, ultrasonic exfoliation, botanical gold serum mask, and sculpting facial massage.',
    },
    {
      id: 'bridal-makeover',
      name: 'Luxe Bridal Makeover',
      category: 'Skin & Bridal',
      priceInr: 14999,
      originalPriceInr: 22000,
      durationMins: 210,
      forWhom: 'Bridal',
      highlight: 'HD & Airbrush',
      description:
        'Bespoke Muhurtham & Reception artistry including HD/Airbrush finish, traditional hair styling, and saree draping.',
    },
    {
      id: 'mens-executive-grooming',
      name: 'Executive Cut & Beard Sculpt',
      category: 'Men & Family',
      priceInr: 699,
      originalPriceInr: 999,
      durationMins: 50,
      forWhom: 'Men',
      highlight: 'Grooming Suite',
      description:
        'Sharp fade or classic scissor cut, hot-towel beard shaping, charcoal de-tan cleanse, and scalp massage.',
    },
    {
      id: 'family-hair-spa',
      name: 'Aromatic Hair Spa & Detox',
      category: 'Men & Family',
      priceInr: 1199,
      originalPriceInr: 1800,
      durationMins: 60,
      forWhom: 'Unisex',
      highlight: 'Family Favorite',
      description:
        'Warm botanical oil ritual, steam therapy, and deep scalp acupressure for complete weekend relaxation.',
    },
  ] as SalonService[],

  timeSlots: [
    '10:00 AM',
    '11:00 AM',
    '12:00 PM',
    '01:30 PM',
    '03:00 PM',
    '04:30 PM',
    '06:00 PM',
    '07:30 PM',
  ],

  upcomingDates: UPCOMING_DATES,

  // Sample pre-booked slots mapped by date ISO so the demo immediately shows realistic live availability.
  sampleBookedSlots: {
    [UPCOMING_DATES[0].iso]: ['11:00 AM', '04:30 PM', '06:00 PM'],
    [UPCOMING_DATES[1].iso]: ['10:00 AM', '01:30 PM', '07:30 PM'],
    [UPCOMING_DATES[2].iso]: ['12:00 PM', '06:00 PM'],
    [UPCOMING_DATES[3].iso]: ['11:00 AM', '03:00 PM'],
    [UPCOMING_DATES[4].iso]: ['04:30 PM', '06:00 PM'],
    [UPCOMING_DATES[5].iso]: ['10:00 AM', '11:00 AM', '04:30 PM', '06:00 PM'],
    [UPCOMING_DATES[6].iso]: ['11:00 AM', '12:00 PM', '06:00 PM', '07:30 PM'],
  } as Record<string, string[]>,

  analytics: {
    topServices: [
      { label: 'Smoothening & Straightening', bookings: 148, share: 92 },
      { label: 'Signature Hair Cuts', bookings: 214, share: 100 },
      { label: 'Keratin & Hair Botox', bookings: 112, share: 76 },
      { label: 'Luxe Facials & Glow', bookings: 96, share: 64 },
      { label: 'Bridal & Reception Looks', bookings: 54, share: 48 },
    ],
    clientMix: [
      { label: 'Women Care & Styling', percentage: 56, color: '#d4af61' },
      { label: "Men's Grooming", percentage: 29, color: '#d88c9a' },
      { label: 'Kids & Family Rituals', percentage: 15, color: '#7a6f82' },
    ],
    busiestDays: [
      { day: 'Mon', occupancy: 46 },
      { day: 'Tue', occupancy: 52 },
      { day: 'Wed', occupancy: 61 },
      { day: 'Thu', occupancy: 68 },
      { day: 'Fri', occupancy: 84 },
      { day: 'Sat', occupancy: 96 },
      { day: 'Sun', occupancy: 94 },
    ],
  },
};
