export type DifficultyLevel = "Easy" | "Moderate" | "Challenging";

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
}

export interface TourPackage {
  slug: string;
  title: string;
  destination: string;
  category: "Trekking" | "Culture" | "Wildlife" | "Adventure";
  duration: string;
  difficulty: DifficultyLevel;
  bestSeason: string;
  priceLabel: string;
  summary: string;
  image: string;
  imageAlt: string;
  featured: boolean;
  highlights: string[];
  itinerary: ItineraryDay[];
  inclusions: string[];
  exclusions: string[];
}

export const PACKAGES: TourPackage[] = [
  {
    slug: "everest-base-camp-trek",
    title: "Everest Base Camp Classic Trek",
    destination: "Everest Base Camp (5,364 m)",
    category: "Trekking",
    duration: "14 Days",
    difficulty: "Challenging",
    bestSeason: "March to May & September to November",
    priceLabel: "From $1,450 (Placeholder)",
    summary:
      "Fly into Lukla and trek through Sherpa villages, suspension bridges, and alpine glaciers to Everest Base Camp and Kala Patthar.",
    image: "/images/everest-base-camp.jpg",
    imageAlt: "Everest Base Camp expedition tents below the Khumbu Icefall",
    featured: true,
    highlights: [
      "Scenic mountain flight to and from Lukla",
      "Acclimatization days in Namche Bazaar and Dingboche",
      "Sunrise panorama from Kala Patthar (5,545 m)",
      "Visit Tengboche Monastery overlooking Ama Dablam",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Kathmandu (1,400 m)",
        description:
          "Airport welcome, hotel check-in in Kathmandu, and trip briefing with your trekking guide.",
      },
      {
        day: 2,
        title: "Fly to Lukla & Trek to Phakding (2,610 m)",
        description:
          "Early morning Himalayan flight to Lukla followed by an easy trail beside the Dudh Koshi river.",
      },
      {
        day: 3,
        title: "Trek to Namche Bazaar (3,440 m)",
        description:
          "Cross high suspension bridges and enter Sagarmatha National Park before ascending to Namche.",
      },
      {
        day: 4,
        title: "Acclimatization Day in Namche Bazaar",
        description:
          "Short morning hike toward Everest View Hotel for your first clear glimpse of Everest and Lhotse.",
      },
      {
        day: 5,
        title: "Trek to Tengboche (3,860 m)",
        description:
          "Contour along forested ridges and climb to Tengboche Monastery.",
      },
      {
        day: 6,
        title: "Trek to Dingboche (4,410 m)",
        description:
          "Pass Pangboche and enter the alpine Imja Valley with wide views of Ama Dablam.",
      },
      {
        day: 7,
        title: "Acclimatization Day in Dingboche",
        description:
          "Optional hike up Nangkartshang Peak to support safe altitude adaptation.",
      },
      {
        day: 8,
        title: "Trek to Lobuche (4,910 m)",
        description:
          "Ascend gradually past Thukla Pass and the memorials along the Khumbu Glacier moraine.",
      },
      {
        day: 9,
        title: "Gorakshep & Everest Base Camp (5,364 m)",
        description:
          "Reach Gorakshep, continue along the glacier to Everest Base Camp, and return to Gorakshep.",
      },
      {
        day: 10,
        title: "Kala Patthar Sunrise & Descent to Pheriche",
        description:
          "Early climb to Kala Patthar for golden sunrise views of Everest before descending.",
      },
      {
        day: 11,
        title: "Trek to Namche Bazaar",
        description:
          "Retrace the trail through Tengboche's pine and rhododendron forests back to Namche.",
      },
      {
        day: 12,
        title: "Trek to Lukla",
        description:
          "Final day on the trail celebrating with your mountain crew in Lukla.",
      },
      {
        day: 13,
        title: "Flight Back to Kathmandu",
        description:
          "Morning flight to Kathmandu with a free afternoon for rest or souvenir shopping.",
      },
      {
        day: 14,
        title: "Departure from Kathmandu",
        description:
          "Transfer to Tribhuvan International Airport for your onward flight.",
      },
    ],
    inclusions: [
      "Airport transfers and Kathmandu hotel nights (Placeholder)",
      "Round-trip domestic flights Kathmandu–Lukla–Kathmandu",
      "Sagarmatha National Park & Khumbu rural permits",
      "Licensed English-speaking trekking guide and porter support",
      "Teahouse accommodation and daily meals during the trek",
    ],
    exclusions: [
      "International airfare and Nepal entry visa fees",
      "Personal trekking gear, travel & high-altitude rescue insurance",
      "Hot showers, Wi-Fi, battery charging, and personal beverages",
      "Tips for guides and porters",
    ],
  },
  {
    slug: "annapurna-base-camp-sanctuary",
    title: "Annapurna Base Camp Sanctuary",
    destination: "Annapurna Base Camp (4,130 m)",
    category: "Trekking",
    duration: "10 Days",
    difficulty: "Moderate",
    bestSeason: "March to May & September to November",
    priceLabel: "From $980 (Placeholder)",
    summary:
      "Journey from Pokhara's lakeside into the heart of the Annapurna Sanctuary, ending at Jhinu Danda's natural riverside hot springs.",
    image: "/images/annapurna-base-camp.jpg",
    imageAlt: "Annapurna Base Camp surrounded by snow-covered Himalayan peaks",
    featured: true,
    highlights: [
      "360-degree Himalayan amphitheater at 4,130 m",
      "Sunrise views of Machhapuchhre (Fishtail) and Annapurna I",
      "Lush bamboo and rhododendron valleys",
      "Relaxing soak at Jhinu Danda hot springs",
    ],
    itinerary: [
      {
        day: 1,
        title: "Kathmandu to Pokhara",
        description:
          "Scenic drive or short flight from Kathmandu to lakeside Pokhara.",
      },
      {
        day: 2,
        title: "Drive to Nayapul & Trek to Ulleri",
        description:
          "Begin the trail through terraced hillsides and stone staircases to Ulleri.",
      },
      {
        day: 3,
        title: "Trek to Ghorepani (2,874 m)",
        description:
          "Walk through oak and rhododendron forests to the ridge village of Ghorepani.",
      },
      {
        day: 4,
        title: "Poon Hill Sunrise & Trek to Tadapani",
        description:
          "Early climb to Poon Hill for sweeping Dhaulagiri and Annapurna panoramas.",
      },
      {
        day: 5,
        title: "Trek to Chhomrong (2,170 m)",
        description:
          "Descend through forest trails and cross the Kimrong Khola to Gurung-inhabited Chhomrong.",
      },
      {
        day: 6,
        title: "Trek to Himalaya / Deurali",
        description:
          "Enter the narrow Modi Khola gorge beneath steep canyon walls.",
      },
      {
        day: 7,
        title: "Trek to Annapurna Base Camp (4,130 m)",
        description:
          "Pass Machhapuchhre Base Camp and arrive in the high-altitude Annapurna Sanctuary.",
      },
      {
        day: 8,
        title: "Descend to Bamboo / Sinuwa",
        description:
          "Enjoy sunrise on the glacier before descending back toward warmer valleys.",
      },
      {
        day: 9,
        title: "Trek to Jhinu Danda & Drive to Pokhara",
        description:
          "Optional soak in natural hot springs before returning by road to Pokhara.",
      },
      {
        day: 10,
        title: "Return to Kathmandu",
        description:
          "Travel back to Kathmandu for farewell dinner or onward departure.",
      },
    ],
    inclusions: [
      "ACAP conservation permit and TIMS card",
      "Kathmandu–Pokhara transport and trailhead transfers",
      "Experienced Annapurna trekking guide",
      "Teahouse lodging and three meals daily on trek",
    ],
    exclusions: [
      "International flights and visa",
      "Travel insurance",
      "Personal expenses and gratuities",
    ],
  },
  {
    slug: "golden-triangle-nepal-tour",
    title: "Kathmandu, Pokhara & Chitwan Explorer",
    destination: "Kathmandu, Pokhara & Chitwan",
    category: "Culture",
    duration: "8 Days",
    difficulty: "Easy",
    bestSeason: "March to May & September to November",
    priceLabel: "From $890 (Placeholder)",
    summary:
      "Nepal's signature cultural and wildlife circuit combining UNESCO temples, Phewa Lake paragliding or boating, and Chitwan jungle safaris.",
    image: "/images/kathmandu.jpg",
    imageAlt: "Boudhanath Stupa in Kathmandu Valley at golden hour",
    featured: true,
    highlights: [
      "UNESCO heritage tour of Kathmandu, Patan & Bhaktapur",
      "Optional Everest Mountain Flight from Kathmandu",
      "Sunrise over Annapurna & paragliding option in Pokhara",
      "Jeep safari and canoe ride in Chitwan National Park",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrive in Kathmandu",
        description:
          "Airport pickup and evening stroll through Thamel's vibrant lanes.",
      },
      {
        day: 2,
        title: "Kathmandu Valley UNESCO Heritage",
        description:
          "Guided visits to Swayambhunath, Boudhanath Stupa, and Patan Durbar Square.",
      },
      {
        day: 3,
        title: "Drive or Fly to Pokhara",
        description:
          "Arrive in Pokhara with an afternoon boat ride on Phewa Lake.",
      },
      {
        day: 4,
        title: "Sarangkot Sunrise & Adventure Activities",
        description:
          "Early viewpoint sunrise followed by optional paragliding or Trisuli rafting en route.",
      },
      {
        day: 5,
        title: "Drive to Chitwan National Park",
        description:
          "Travel to Nepal's subtropical Terai lowlands and enjoy a sunset riverside walk.",
      },
      {
        day: 6,
        title: "Chitwan Jungle Safari & Canoeing",
        description:
          "Full-day wildlife program spotting one-horned rhinos, deer, and river birds.",
      },
      {
        day: 7,
        title: "Return to Kathmandu",
        description:
          "Drive or fly back to Kathmandu for a relaxed final evening.",
      },
      {
        day: 8,
        title: "Departure",
        description: "Transfer to the international airport.",
      },
    ],
    inclusions: [
      "Private vehicle transfers between cities",
      "3-star or boutique hotel stays with breakfast (Placeholder)",
      "Chitwan jungle safari activities and park fees",
      "Licensed city heritage guides",
    ],
    exclusions: [
      "Optional Everest Mountain Flight and paragliding fees",
      "Monument entry tickets (or packaged per request)",
      "Personal meals not listed and gratuities",
    ],
  },
  {
    slug: "upper-mustang-jeep-expedition",
    title: "Upper Mustang Overland & Cultural Tour",
    destination: "Upper Mustang",
    category: "Adventure",
    duration: "9 Days",
    difficulty: "Moderate",
    bestSeason: "March to May & September to November",
    priceLabel: "From $1,690 (Placeholder)",
    summary:
      "Travel by 4WD jeep across dramatic trans-Himalayan gorges to the medieval walled city of Lo Manthang.",
    image: "/images/upper-mustang.jpg",
    imageAlt: "Red cliffs and whitewashed village of Upper Mustang",
    featured: true,
    highlights: [
      "4WD overland drive through Kali Gandaki gorge",
      "Explore the walled kingdom of Lo Manthang",
      "Visit ancient Chhoser sky caves and centuries-old gompas",
      "Views of Nilgiri, Dhaulagiri, and Annapurna",
    ],
    itinerary: [
      {
        day: 1,
        title: "Kathmandu to Pokhara",
        description: "Travel to Pokhara and prepare restricted-area permits.",
      },
      {
        day: 2,
        title: "Fly to Jomsom & Drive to Kagbeni",
        description:
          "Morning mountain flight to Jomsom and jeep ride to the gateway village of Kagbeni.",
      },
      {
        day: 3,
        title: "Drive to Charang via Syangboche",
        description:
          "Cross high wind-swept passes with panoramic views of red canyons.",
      },
      {
        day: 4,
        title: "Arrive in Lo Manthang (3,840 m)",
        description:
          "Enter the ancient walled capital of Upper Mustang and explore its monasteries.",
      },
      {
        day: 5,
        title: "Chhoser Caves & Kora La Border Viewpoint",
        description:
          "Visit multi-story cliffside caves and nomadic Tibetan-border plateaus.",
      },
      {
        day: 6,
        title: "Drive to Ghami & Samar",
        description:
          "Return south stopping at iconic chortens and red cliff formations.",
      },
      {
        day: 7,
        title: "Drive to Jomsom via Muktinath",
        description:
          "Visit sacred Muktinath Temple before descending to Jomsom.",
      },
      {
        day: 8,
        title: "Fly to Pokhara & Continue to Kathmandu",
        description: "Morning flight out of the Kali Gandaki valley.",
      },
      {
        day: 9,
        title: "Departure",
        description: "Airport transfer in Kathmandu.",
      },
    ],
    inclusions: [
      "Upper Mustang Restricted Area Permit & ACAP fee",
      "Private 4WD jeep with experienced mountain driver",
      "Jomsom domestic flights and local guesthouses",
      "Licensed cultural guide",
    ],
    exclusions: [
      "International airfare and visa",
      "Personal travel insurance",
      "Beverages and gratuities",
    ],
  },
  {
    slug: "chitwan-lumbini-wildlife-heritage",
    title: "Chitwan Wildlife & Lumbini Peace Trail",
    destination: "Chitwan & Lumbini",
    category: "Wildlife",
    duration: "6 Days",
    difficulty: "Easy",
    bestSeason: "March to May & September to November",
    priceLabel: "From $720 (Placeholder)",
    summary:
      "Pair thrilling jungle safaris in Chitwan National Park with serene pilgrimage walks in Lumbini, birthplace of Lord Buddha.",
    image: "/images/chitwan.jpg",
    imageAlt: "One-horned rhinoceros in Chitwan National Park at sunrise",
    featured: false,
    highlights: [
      "Guided jeep safari and Rapti River canoeing in Chitwan",
      "Visit Maya Devi Temple and Ashoka Pillar in Lumbini",
      "Tour international Buddhist monasteries",
      "Comfortable low-altitude itinerary suitable for families",
    ],
    itinerary: [
      {
        day: 1,
        title: "Kathmandu to Chitwan",
        description: "Scenic drive or short flight to Bharatpur / Chitwan.",
      },
      {
        day: 2,
        title: "Full-Day Chitwan National Park Safari",
        description:
          "Morning dugout canoe trip, nature walk, and afternoon open-jeep safari.",
      },
      {
        day: 3,
        title: "Drive to Lumbini",
        description:
          "Continue west across the Terai plains to the Sacred Garden of Lumbini.",
      },
      {
        day: 4,
        title: "Lumbini Sacred Garden & Monasteries",
        description:
          "Explore Maya Devi Temple, the Peace Flame, and global monastic zones.",
      },
      {
        day: 5,
        title: "Return to Kathmandu",
        description: "Short flight from Bhairahawa back to Kathmandu.",
      },
      {
        day: 6,
        title: "Departure",
        description: "Transfer to Tribhuvan International Airport.",
      },
    ],
    inclusions: [
      "Private transport and domestic flight Bhairahawa–Kathmandu",
      "Jungle lodge & hotel accommodation with breakfast",
      "Chitwan park permits and naturalist guide",
    ],
    exclusions: [
      "International airfare and visa",
      "Lunches and dinners outside Chitwan package",
      "Personal expenses",
    ],
  },
  {
    slug: "rara-lake-wilderness-escape",
    title: "Rara Lake Alpine Wilderness",
    destination: "Rara Lake",
    category: "Wildlife",
    duration: "8 Days",
    difficulty: "Moderate",
    bestSeason: "March to May & September to November",
    priceLabel: "From $1,180 (Placeholder)",
    summary:
      "Escape to Nepal's remote far-west to experience the crystal-blue waters of Rara Lake, pine forests, and tranquil Himalayan ridges.",
    image: "/images/rara-lake.jpg",
    imageAlt: "Turquoise Rara Lake surrounded by pine forests and mountains",
    featured: false,
    highlights: [
      "Scenic flights via Nepalgunj to Talcha airstrip",
      "Hike Murma Top for panoramic views of Rara Lake",
      "Boating on Nepal's largest alpine lake",
      "Spot Himalayan musk deer and migratory birds",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrive in Kathmandu",
        description: "Welcome briefing and trek preparation.",
      },
      {
        day: 2,
        title: "Fly Kathmandu to Nepalgunj",
        description: "Afternoon flight to western Nepal's gateway city.",
      },
      {
        day: 3,
        title: "Fly to Talcha & Trek to Rara Lake (2,990 m)",
        description:
          "Short mountain flight followed by a scenic walk through pine forests to the lakeshore.",
      },
      {
        day: 4,
        title: "Rara Lake Exploration & Boating",
        description:
          "Circuit walk along the shore and tranquil wooden boat ride.",
      },
      {
        day: 5,
        title: "Hike to Murma Top (3,630 m)",
        description:
          "Climb to a sweeping viewpoint overlooking the entire lake basin and distant snow peaks.",
      },
      {
        day: 6,
        title: "Trek Back to Talcha",
        description: "Gentle return walk to Talcha airstrip.",
      },
      {
        day: 7,
        title: "Fly to Nepalgunj & Kathmandu",
        description: "Connecting domestic flights back to the capital.",
      },
      {
        day: 8,
        title: "Departure",
        description: "Airport transfer in Kathmandu.",
      },
    ],
    inclusions: [
      "Domestic flights Kathmandu–Nepalgunj–Talcha round-trip",
      "Rara National Park permits",
      "Local lodge accommodation and meals at Rara",
      "Experienced wilderness guide",
    ],
    exclusions: [
      "International flights and Nepal visa",
      "Travel insurance",
      "Personal gear and gratuities",
    ],
  },
];
