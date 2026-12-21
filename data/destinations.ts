export type DestinationCategory =
  | "All"
  | "Trekking"
  | "Culture"
  | "Wildlife"
  | "Adventure";

export const DESTINATION_CATEGORIES: DestinationCategory[] = [
  "All",
  "Trekking",
  "Culture",
  "Wildlife",
  "Adventure",
];

export interface Destination {
  id: string;
  name: string;
  region: string;
  category: Exclude<DestinationCategory, "All">;
  elevation: string;
  bestSeason: string;
  shortDescription: string;
  activities: string[];
  image: string;
  imageAlt: string;
  featured: boolean;
}

export const DESTINATIONS: Destination[] = [
  {
    id: "kathmandu-valley",
    name: "Kathmandu Valley",
    region: "Central Nepal",
    category: "Culture",
    elevation: "1,400 m",
    bestSeason: "March to May & September to November",
    shortDescription:
      "Home to seven UNESCO World Heritage monuments including Boudhanath Stupa, Swayambhunath, Pashupatinath, and historic Durbar Squares.",
    activities: ["UNESCO Heritage Walks", "Mountain Flight", "Newari Cuisine"],
    image: "/images/kathmandu.jpg",
    imageAlt:
      "Boudhanath Stupa in Kathmandu Valley draped with colorful prayer flags under golden sunlight",
    featured: true,
  },
  {
    id: "pokhara",
    name: "Pokhara",
    region: "Gandaki Province",
    category: "Adventure",
    elevation: "822 m",
    bestSeason: "March to May & September to November",
    shortDescription:
      "Lakeside gateway to the Annapurnas, famed for tranquil Phewa Lake, Sarangkot sunrises, paragliding, and white-water rafting.",
    activities: ["Paragliding", "Rafting", "Phewa Lake Boating"],
    image: "/images/pokhara.jpg",
    imageAlt:
      "Colorful wooden boats on Phewa Lake in Pokhara reflecting the snow-capped Annapurna peaks",
    featured: true,
  },
  {
    id: "everest-base-camp",
    name: "Everest Base Camp (5,364 m)",
    region: "Khumbu Region",
    category: "Trekking",
    elevation: "5,364 m",
    bestSeason: "March to May & September to November",
    shortDescription:
      "Follow legendary Sherpa trails through Namche Bazaar and Tengboche Monastery to stand beneath the Khumbu Icefall and Mount Everest.",
    activities: ["Trekking", "Mountain Flight", "Monastery Visits"],
    image: "/images/everest-base-camp.jpg",
    imageAlt:
      "Everest Base Camp at 5,364 meters with expedition tents, prayer flags, and the Khumbu Icefall",
    featured: true,
  },
  {
    id: "annapurna-base-camp",
    name: "Annapurna Base Camp (4,130 m)",
    region: "Annapurna Sanctuary",
    category: "Trekking",
    elevation: "4,130 m",
    bestSeason: "March to May & September to November",
    shortDescription:
      "Trek through rhododendron forests and terraced Gurung villages into a dramatic 360-degree amphitheater of towering Himalayan peaks.",
    activities: ["Trekking", "Natural Hot Springs", "Sunrise Panoramas"],
    image: "/images/annapurna-base-camp.jpg",
    imageAlt:
      "Annapurna Base Camp stone lodge surrounded by a 360-degree wall of snow-covered Himalayan peaks",
    featured: true,
  },
  {
    id: "chitwan-national-park",
    name: "Chitwan National Park",
    region: "Southern Terai",
    category: "Wildlife",
    elevation: "150 m",
    bestSeason: "March to May & September to November",
    shortDescription:
      "A UNESCO-listed subtropical sanctuary sheltering greater one-horned rhinoceros, Bengal tigers, gharials, and over 500 bird species.",
    activities: ["Jungle Safari", "Dugout Canoeing", "Birdwatching"],
    image: "/images/chitwan.jpg",
    imageAlt:
      "Greater one-horned rhinoceros in tall elephant grass beside a misty river in Chitwan National Park",
    featured: true,
  },
  {
    id: "lumbini",
    name: "Lumbini",
    region: "Rupandehi, Terai",
    category: "Culture",
    elevation: "150 m",
    bestSeason: "March to May & September to November",
    shortDescription:
      "The sacred birthplace of Siddhartha Gautama (Lord Buddha), featuring the Maya Devi Temple, Ashoka Pillar, and international monasteries.",
    activities: ["Sacred Garden Tour", "Meditation", "Heritage Cycling"],
    image: "/images/lumbini.jpg",
    imageAlt:
      "Maya Devi Temple and peaceful reflection pool in Lumbini Sacred Garden at sunrise",
    featured: false,
  },
  {
    id: "upper-mustang",
    name: "Upper Mustang",
    region: "Trans-Himalayan Region",
    category: "Adventure",
    elevation: "3,840 m",
    bestSeason: "March to May & September to November",
    shortDescription:
      "An arid, wind-carved Himalayan kingdom behind the Annapurnas with ancient sky caves, red cliffs, and the walled city of Lo Manthang.",
    activities: ["Overland Jeep Safari", "Trekking", "Cultural Exploration"],
    image: "/images/upper-mustang.jpg",
    imageAlt:
      "Dramatic red canyons and whitewashed Tibetan-style village in Upper Mustang, Nepal",
    featured: true,
  },
  {
    id: "rara-lake",
    name: "Rara Lake",
    region: "Far-Western Nepal (Mugu)",
    category: "Wildlife",
    elevation: "2,990 m",
    bestSeason: "March to May & September to November",
    shortDescription:
      "Nepal's largest alpine lake, set inside remote Rara National Park amidst fragrant blue pine forests and snow-dusted ridges.",
    activities: ["Lakeside Trekking", "Boating", "Wildlife Spotting"],
    image: "/images/rara-lake.jpg",
    imageAlt:
      "Deep turquoise waters of Rara Lake framed by pine forests and Himalayan peaks",
    featured: false,
  },
];
