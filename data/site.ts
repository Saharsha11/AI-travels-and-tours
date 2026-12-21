export const SITE_CONFIG = {
  name: "AI Travels and Tours",
  tagline: "Discover Nepal — From Himalayan Peaks to Sacred Valleys",
  description:
    "Curated Nepal trekking, cultural heritage, wildlife safari, and adventure tours by AI Travels and Tours.",
  contact: {
    phone: "+977-1-XXXXXXX (Placeholder)",
    whatsappNumber: "9779800000000", // Placeholder WhatsApp number
    whatsappDisplay: "+977-98XXXXXXXX (Placeholder)",
    email: "info@aitravels-placeholder.com",
    address: "KG Tower, Lazimpat, Kathmandu, Nepal",
    hours: "Sun – Fri: 9:00 AM – 6:00 PM NPT (Placeholder)",
  },
  bestSeasonsSummary: "March to May & September to November",
  activities: [
    "Trekking",
    "Paragliding",
    "Rafting",
    "Jungle Safari",
    "Mountain Flight",
  ],
};

export interface StatItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
  note: string;
}

export const STATS: StatItem[] = [
  {
    id: "destinations",
    value: 8,
    suffix: "",
    label: "Iconic Nepal Regions",
    note: "Himalayas, valleys & Terai",
  },
  {
    id: "elevation",
    value: 5364,
    suffix: "m",
    label: "Max Trek Altitude",
    note: "Everest Base Camp",
  },
  {
    id: "seasons",
    value: 2,
    suffix: "",
    label: "Peak Travel Seasons",
    note: "Mar–May & Sep–Nov",
  },
  {
    id: "activities",
    value: 5,
    suffix: "+",
    label: "Signature Experiences",
    note: "Trek, fly, raft & safari",
  },
];

export interface WhyChooseUsItem {
  id: string;
  title: string;
  description: string;
  iconName: "compass" | "shield" | "calendar" | "map";
}

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    id: "local-expertise",
    title: "Local Himalayan Expertise",
    description:
      "Routes crafted around real trail conditions, acclimatization pacing, and authentic teahouse hospitality across Nepal.",
    iconName: "compass",
  },
  {
    id: "safety-first",
    title: "Safety & Pacing Priority",
    description:
      "Thoughtful altitude schedules, licensed local guides, and clear pre-trip preparation for every trekker and traveler.",
    iconName: "shield",
  },
  {
    id: "seasonal-timing",
    title: "Optimal Seasonal Planning",
    description:
      "Departures timed for Nepal's clearest skies in spring (March–May) and autumn (September–November).",
    iconName: "calendar",
  },
  {
    id: "all-in-one",
    title: "Culture, Wildlife & Peaks",
    description:
      "Combine UNESCO heritage in Kathmandu and Lumbini with Chitwan safaris, Pokhara flights, and high-altitude treks.",
    iconName: "map",
  },
];

export interface Testimonial {
  id: string;
  name: string;
  origin: string;
  trip: string;
  quote: string;
  placeholderNote: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Sample Traveler A (Placeholder)",
    origin: "United Kingdom",
    trip: "Everest Base Camp Trek",
    quote:
      "Every teahouse stop and acclimatization day felt well-paced. Seeing Everest at sunrise from Kala Patthar was unforgettable.",
    placeholderNote: "Placeholder testimonial for client review",
  },
  {
    id: "t2",
    name: "Sample Traveler B (Placeholder)",
    origin: "Australia",
    trip: "Kathmandu, Pokhara & Chitwan",
    quote:
      "Seamless transitions between Kathmandu heritage sites, paragliding over Phewa Lake, and spotting rhinos in Chitwan.",
    placeholderNote: "Placeholder testimonial for client review",
  },
  {
    id: "t3",
    name: "Sample Traveler C (Placeholder)",
    origin: "Germany",
    trip: "Annapurna Base Camp",
    quote:
      "Clear communication from day one and a supportive mountain team who made our autumn trek smooth and memorable.",
    placeholderNote: "Placeholder testimonial for client review",
  },
];
