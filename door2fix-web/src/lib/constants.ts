/**
 * Door2Fix Mobile — Business Constants
 * ======================================
 * Single source of truth for all business-critical values.
 * Never hardcode these values anywhere else in the codebase.
 *
 * ⚠️  BUSINESS RULES — DO NOT MODIFY WITHOUT OWNER SIGN-OFF:
 *   - Parts must NEVER be described as "original" or "genuine"
 *   - Visit fee is ALWAYS charged (never waived)
 *   - Inspection fee is ONLY charged when customer declines repair
 */

// ─────────────────────────────────────────────────────
// CONTACT & IDENTITY
// ─────────────────────────────────────────────────────
export const BUSINESS_NAME       = 'Door2Fix Mobile';
export const BUSINESS_TAGLINE    = 'Doorstep Mobile Repair in 30 Minutes';
export const WHATSAPP_NUMBER     = '7436020661';
export const PHONE_NUMBER        = '7436020661';
export const WHATSAPP_API_BASE   = `https://wa.me/91${WHATSAPP_NUMBER}`;

// ─────────────────────────────────────────────────────
// LOCATION
// ─────────────────────────────────────────────────────
export const WORKSHOP_ADDRESS = '83/1 Jantanagar, Near Khoja Jammat Khana, Ramol Road, CTM, Ahmedabad 382449';
export const WORKSHOP_CITY    = 'Ahmedabad';
export const WORKSHOP_STATE   = 'Gujarat';
export const WORKSHOP_PINCODE = '382449';
export const SERVICE_AREAS    = [
  'Vastrapur',
  'Satellite',
  'SG Highway',
  'Maninagar',
  'Bopal',
  'CTM',
  'Ramol',
  'Naroda',
  'Chandkheda',
  'Gandhinagar',
  'Thaltej',
  'Prahlad Nagar',
  'Navrangpura',
  'Ashram Road',
  'Iscon',
  'Science City',
] as const;

// ─────────────────────────────────────────────────────
// WORKING HOURS
// ─────────────────────────────────────────────────────
export const WORKING_HOURS_START = '10:00';   // 24h format
export const WORKING_HOURS_END   = '19:00';   // 10 AM – 7 PM
export const WORKING_HOURS_DISPLAY = '10:00 AM – 7:00 PM';
export const WORKING_DAYS        = 'Mon – Sun'; // 7 days

export const BOOKING_SLOTS = [
  '10:00 AM – 12:00 PM',
  '12:00 PM – 2:00 PM',
  '2:00 PM – 4:00 PM',
  '4:00 PM – 6:00 PM',
  '6:00 PM – 7:00 PM',
] as const;

export type BookingSlot = (typeof BOOKING_SLOTS)[number];

// ─────────────────────────────────────────────────────
// PRICING POLICY
// ─────────────────────────────────────────────────────
/** ₹100 — Mandatory doorstep visit fee, always added to order total */
export const VISIT_FEE_INR = 100;

/**
 * ₹350 — Inspection fee charged ONLY when:
 * 1. Technician arrives at the customer's location
 * 2. Device is inspected
 * 3. Customer declines the repair
 * If customer proceeds with repair, inspection fee is waived.
 */
export const INSPECTION_FEE_INR = 350;

/** Approximate radius (km) within which ₹100 visit fee applies */
export const STANDARD_SERVICE_RADIUS_KM = 5;

// ─────────────────────────────────────────────────────
// REPAIR QUALITY TIERS
// ─────────────────────────────────────────────────────
// NEVER use "original" or "genuine" — only these approved tier names

export const QUALITY_TIERS = {
  DOOR2FIX_PREMIUM: 'Door2Fix Premium',  // Best aftermarket display (1 month warranty)
  LOCAL_AMOLED:     'Local AMOLED',      // Good quality AMOLED (no warranty)
  LOCAL_INCELL:     'Local Incell',      // Budget option (no warranty)
  DOOR2FIX_BATTERY: 'Door2Fix Battery',  // High quality battery (6 months warranty)
  LOCAL_BATTERY:    'Local Battery',     // Budget battery (3 months warranty)
  STANDARD:         'Standard',          // General Android parts
} as const;

export type QualityTier = (typeof QUALITY_TIERS)[keyof typeof QUALITY_TIERS];

// ─────────────────────────────────────────────────────
// WARRANTY POLICY (days)
// ─────────────────────────────────────────────────────
export const WARRANTY_DAYS: Record<QualityTier, number> = {
  'Door2Fix Premium':  30,   // 1 month
  'Local AMOLED':       0,   // No warranty
  'Local Incell':       0,   // No warranty
  'Door2Fix Battery': 180,   // 6 months
  'Local Battery':     90,   // 3 months
  'Standard':           0,   // No warranty
};

export function warrantyText(days: number): string {
  if (days === 180) return '6 Months Warranty';
  if (days === 90)  return '3 Months Warranty';
  if (days === 30)  return '1 Month Warranty';
  return 'No Warranty';
}

// ─────────────────────────────────────────────────────
// ORDER STATUS MACHINE
// ─────────────────────────────────────────────────────
export const ORDER_STATUSES = [
  'REQUEST_RECEIVED',
  'CONFIRMED',
  'TECHNICIAN_ASSIGNED',
  'OUT_FOR_REPAIR',
  'REPAIR_IN_PROGRESS',
  'REPAIR_COMPLETED',
  'CANCELLED',
] as const;

export type OrderStatus = (typeof ORDER_STATUSES)[number];

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  REQUEST_RECEIVED:    'Request Received',
  CONFIRMED:           'Confirmed',
  TECHNICIAN_ASSIGNED: 'Technician Assigned',
  OUT_FOR_REPAIR:      'Technician On the Way',
  REPAIR_IN_PROGRESS:  'Repair In Progress',
  REPAIR_COMPLETED:    'Repair Completed ✅',
  CANCELLED:           'Cancelled',
};

// ─────────────────────────────────────────────────────
// SEO & SCHEMA
// ─────────────────────────────────────────────────────
export const LOCAL_BUSINESS_SCHEMA = {
  '@context':    'https://schema.org',
  '@type':       'MobilePhoneRepair',
  name:          BUSINESS_NAME,
  description:   '30-Minute Doorstep Mobile Repair Service in Ahmedabad & Gandhinagar. Screen, Battery, Charging Port & more. 100% Data Safe. No Fix, No Fee.',
  telephone:     `+91${PHONE_NUMBER}`,
  priceRange:    '₹₹',
  currenciesAccepted: 'INR',
  paymentAccepted: 'Cash, UPI, Online Transfer',
  openingHours:  'Mo-Su 10:00-19:00',
  address: {
    '@type':           'PostalAddress',
    streetAddress:     '83/1 Jantanagar, Near Khoja Jammat Khana, Ramol Road, CTM',
    addressLocality:   'Ahmedabad',
    addressRegion:     'Gujarat',
    postalCode:        '382449',
    addressCountry:    'IN',
  },
  geo: {
    '@type':    'GeoCoordinates',
    latitude:   '23.0225',   // Approximate Ahmedabad CTM coords
    longitude:  '72.6119',
  },
  areaServed: SERVICE_AREAS,
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Mobile Repair Services',
  },
};

// ─────────────────────────────────────────────────────
// WHATSAPP DEEP-LINK BUILDER
// ─────────────────────────────────────────────────────
export function buildWhatsAppLink(message: string): string {
  return `${WHATSAPP_API_BASE}?text=${encodeURIComponent(message)}`;
}

export function buildBookingWhatsAppMessage(params: {
  customerName: string;
  phone: string;
  model: string;
  issue: string;
  locality: string;
  slot?: string;
}): string {
  return (
    `Hi Door2Fix! 👋\n\n` +
    `📱 *Device:* ${params.model}\n` +
    `🔧 *Issue:* ${params.issue}\n` +
    `📍 *Location:* ${params.locality}\n` +
    (params.slot ? `🕐 *Slot:* ${params.slot}\n` : '') +
    `👤 *Name:* ${params.customerName}\n` +
    `📞 *Phone:* ${params.phone}\n\n` +
    `Please confirm my doorstep repair booking. 🙏`
  );
}

// ─────────────────────────────────────────────────────
// ORDER REFERENCE ID GENERATOR
// ─────────────────────────────────────────────────────
export function generateReferenceId(): string {
  const date = new Date();
  const dateStr = date.toISOString().slice(0, 10).replace(/-/g, '');
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `D2F-${dateStr}-${rand}`;
}
