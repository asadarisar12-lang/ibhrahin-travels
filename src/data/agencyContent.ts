export interface UmrahPackage {
  id: string;
  tierLabel: string;
  title: string;
  duration: string;
  accommodation: string;
  transport: string;
  inclusions: string[];
  indicativeRangePkr: string;
  indicativeNote: string;
}

export interface AgencyService {
  index: string;
  id: string;
  title: string;
  summary: string;
  detail: string;
}

export interface AgencyHighlight {
  index: string;
  title: string;
  description: string;
}

export interface ApprovedReview {
  id: string;
  author: string;
  city: string;
  quote: string;
}

/**
 * Centralized agency configuration for Ebrahim Travel & Tours.
 * Update contact details, business hours, packages, services, or approved reviews here.
 */
export const AGENCY_CONFIG = {
  name: "Ebrahim Travel & Tours",
  operatingSince: 2016,
  city: "Mirpurkhas, Pakistan",
  address: "1st Floor, Zainab Eye Hospital, New Town, Mirpurkhas, Pakistan",
  phonePrimary: {
    display: "+92 233 872288",
    href: "tel:+92233872288",
  },
  phoneWhatsApp: {
    display: "+92 334 2091881",
    href: "tel:+923342091881",
    whatsappNumber: "923342091881",
  },
  hours: {
    openDays: "Monday–Thursday & Saturday–Sunday",
    openTime: "10:30 AM – 7:30 PM",
    closedDay: "Friday closed",
    fullSummary:
      "Monday–Thursday and Saturday–Sunday, 10:30 AM–7:30 PM; Friday closed",
  },
  mapsDirectionsUrl:
    "https://www.google.com/maps/search/?api=1&query=Zainab+Eye+Hospital+New+Town+Mirpurkhas+Pakistan",
  heroVideoPath:
    "/assets/aistudio/Airplane_flying_toward_Makkah_7ed599af_990df87c.mp4",
  hero: {
    kicker: "Mirpurkhas, Pakistan · Serving Pilgrims Since 2016",
    headline: "Your Sacred Journey Begins Here",
    subtitle: "Umrah and travel, thoughtfully arranged from Mirpurkhas.",
    primaryCta: "Explore Umrah Packages",
    secondaryCta: "Chat on WhatsApp",
  },
  about: {
    heading: "Steady guidance from Mirpurkhas since 2016",
    paragraphs: [
      "Founded in 2016 in New Town, Mirpurkhas, Ebrahim Travel & Tours supports individuals, families, and community groups preparing for Umrah and international travel.",
      "From explaining visa requirements and coordinating air tickets to arranging ground transport and hotel stays in Makkah and Madinah, our office prioritizes clear communication, respectful preparation, and attentive personal assistance before departure.",
    ],
  },
  footerDisclaimer:
    "Package outlines, flight schedules, hotel categories, and indicative PKR estimates shown on this website are subject to change and availability until confirmed directly with Ebrahim Travel & Tours.",
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const defaultMsg =
    "Assalam-o-Alaikum Ebrahim Travel & Tours, I would like to enquire about Umrah and travel arrangements.";
  const text = encodeURIComponent(customMessage || defaultMsg);
  return `https://wa.me/${AGENCY_CONFIG.phoneWhatsApp.whatsappNumber}?text=${text}`;
}

export const TRUST_HIGHLIGHTS: AgencyHighlight[] = [
  {
    index: "01",
    title: "Personal Guidance",
    description:
      "One-on-one consultations at our Mirpurkhas office or over phone and WhatsApp to plan every stage at your pace.",
  },
  {
    index: "02",
    title: "Complete Travel Arrangements",
    description:
      "Coordinated support covering Umrah visa assistance, air ticketing, hotel bookings, bus transport, and Ziyarat.",
  },
  {
    index: "03",
    title: "Operating Since 2016",
    description:
      "Serving travelers across Mirpurkhas and Sindh with clear documentation and straightforward communication.",
  },
];

/**
 * Sample indicative Umrah package outlines.
 * Hotel names, airline details, and live availability are intentionally omitted;
 * travelers are guided to request a current confirmed quote.
 */
export const UMRAH_PACKAGES: UmrahPackage[] = [
  {
    id: "economy-group",
    tierLabel: "Essential Group Tier",
    title: "14-Day Pilgrim Group",
    duration: "14 Days · Makkah & Madinah",
    accommodation:
      "Standard multi-sharing hotel tier in Makkah and Madinah (exact properties confirmed upon booking)",
    transport: "Scheduled intercity bus transfers and airport ground transport",
    inclusions: [
      "Umrah visa processing assistance",
      "Return air ticketing coordination",
      "Makkah and Madinah hotel stays",
      "Shared coach transport between cities",
    ],
    indicativeRangePkr: "PKR 245,000 – 295,000",
    indicativeNote: "Indicative sample range · Subject to confirmation",
  },
  {
    id: "comfort-family",
    tierLabel: "Balanced Family Tier",
    title: "15-Day Comfort Family Stay",
    duration: "15 Days · Makkah & Madinah",
    accommodation:
      "Comfort-tier family room options (double, triple, or quad sharing arranged per request)",
    transport:
      "Arranged Saudi ground transfers with guided Ziyarat scheduling",
    inclusions: [
      "Umrah visa processing assistance",
      "Air ticketing arranged to match family dates",
      "Makkah and Madinah accommodation coordination",
      "Ziyarat excursions and local support",
    ],
    indicativeRangePkr: "PKR 310,000 – 385,000",
    indicativeNote: "Indicative sample range · Subject to confirmation",
  },
  {
    id: "extended-sanctuary",
    tierLabel: "Extended Stay Tier",
    title: "21-Day Two-Haram Itinerary",
    duration: "21 Days · Extended Stay",
    accommodation:
      "Tailored proximity and room-sharing tier arranged to suit elders and families",
    transport:
      "Dedicated airport reception, intercity bus transport, and Ziyarat coordination",
    inclusions: [
      "Umrah visa processing and pre-departure briefing",
      "Return flight routing options from Pakistan",
      "Extended hotel bookings in both holy cities",
      "Guided Ziyarat and itinerary assistance",
    ],
    indicativeRangePkr: "PKR 365,000 – 460,000",
    indicativeNote: "Indicative sample range · Subject to confirmation",
  },
];

export const AGENCY_SERVICES: AgencyService[] = [
  {
    index: "01",
    id: "umrah-packages",
    title: "Umrah Packages",
    summary: "Thoughtfully structured itineraries for individuals, families, and groups.",
    detail:
      "Planned around preferred travel dates, group size, and room preferences from Mirpurkhas.",
  },
  {
    index: "02",
    id: "visa-assistance",
    title: "Visa Assistance",
    summary: "Clear document checklists and application submission support.",
    detail:
      "Guidance on passport validity, required paperwork, and processing timelines before travel.",
  },
  {
    index: "03",
    id: "air-ticketing",
    title: "Air Ticketing",
    summary: "Flight routing and fare coordination from major Pakistani hubs.",
    detail:
      "Assistance comparing departure dates, baggage allowances, and return connections.",
  },
  {
    index: "04",
    id: "hotel-bookings",
    title: "Hotel Bookings",
    summary: "Accommodation arranged in Makkah, Madinah, and global destinations.",
    detail:
      "Room configurations matched to solo travelers, couples, elders, and extended families.",
  },
  {
    index: "05",
    id: "bus-transport",
    title: "Bus Transport",
    summary: "Organized ground transfers between airports, Makkah, and Madinah.",
    detail:
      "Coordinated coach and intercity transport so transitions remain calm and predictable.",
  },
  {
    index: "06",
    id: "ziyarat",
    title: "Ziyarat",
    summary: "Arranged visits to significant historical sites in Makkah and Madinah.",
    detail:
      "Planned group or family Ziyarat schedules with respectful timing and clear pickup points.",
  },
  {
    index: "07",
    id: "guided-tours",
    title: "Guided Tours",
    summary: "Supportive itinerary planning and accompanied travel options.",
    detail:
      "Helpful orientation and practical guidance tailored especially for first-time travelers.",
  },
  {
    index: "08",
    id: "domestic-international",
    title: "Domestic & International Travel",
    summary: "Ticketing and travel arrangements within Pakistan and abroad.",
    detail:
      "Assistance for family visits, regional trips, and international travel planning.",
  },
];

export const WHY_CHOOSE_US: AgencyHighlight[] = [
  {
    index: "01",
    title: "Personal Assistance at Every Step",
    description:
      "Speak directly with our Mirpurkhas team in person, by phone, or on WhatsApp when comparing options or preparing travel papers.",
  },
  {
    index: "02",
    title: "Clear, Honest Communication",
    description:
      "We outline what is included, explain indicative pricing clearly, and confirm final terms only once dates and bookings are verified.",
  },
  {
    index: "03",
    title: "Practical Travel Coordination",
    description:
      "From visa paperwork and flight bookings to bus transfers and Ziyarat schedules, details are organized together in one place.",
  },
];

/**
 * Only genuine, agency-approved reviews should be added here.
 * Leave empty until Ebrahim Travel & Tours approves specific testimonials for publication.
 */
export const APPROVED_REVIEWS: ApprovedReview[] = [];
