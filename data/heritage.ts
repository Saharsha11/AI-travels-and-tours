export interface HeritageSite {
  id: string;
  name: string;
  location: string;
  eraOrStatus: string;
  architectureStyle: string;
  shortDescription: string;
  image: string;
  imageAlt: string;
}

export const HERITAGE_SITES: HeritageSite[] = [
  {
    id: "kathmandu-durbar-square",
    name: "Kathmandu Durbar Square",
    location: "Basantapur, Kathmandu",
    eraOrStatus: "UNESCO World Heritage Site",
    architectureStyle: "Malla-era Pagoda & Courtyard Palaces",
    shortDescription:
      "Historic royal plaza of Kathmandu featuring Hanuman Dhoka Palace, Taleju Temple, Kumari Ghar, and intricately carved Newari wooden struts.",
    image: "/images/heritage/kathmandu-durbar.jpg",
    imageAlt:
      "Kathmandu Durbar Square historic brick and carved wood pagoda temples",
  },
  {
    id: "patan-durbar-square",
    name: "Patan Durbar Square",
    location: "Lalitpur (Patan)",
    eraOrStatus: "UNESCO World Heritage Site",
    architectureStyle: "Newari Brick, Stone & Gilded Metalwork",
    shortDescription:
      "Renowned for the stone-carved Krishna Mandir, Golden Temple (Hiranya Varna Mahavihar), and master artisan courtyards.",
    image: "/images/heritage/patan-durbar.jpg",
    imageAlt:
      "Patan Durbar Square showcasing Krishna Mandir and traditional brick palaces",
  },
  {
    id: "bhaktapur-durbar-square",
    name: "Bhaktapur Durbar Square",
    location: "Bhaktapur",
    eraOrStatus: "UNESCO World Heritage Site",
    architectureStyle: "55-Window Palace & Nyatapola Pagoda",
    shortDescription:
      "Living medieval city celebrated for the five-story Nyatapola Temple, the 55-Window Palace, Golden Gate, and traditional pottery squares.",
    image: "/images/heritage/bhaktapur-durbar.jpg",
    imageAlt:
      "Bhaktapur Durbar Square with brick temples and traditional Newari architecture",
  },
  {
    id: "swayambhunath",
    name: "Swayambhunath",
    location: "Kathmandu Valley Hilltop",
    eraOrStatus: "UNESCO World Heritage Site",
    architectureStyle: "Ancient Whitewashed Dome & Gilded Spire",
    shortDescription:
      "Sacred hilltop stupa overlooking Kathmandu Valley, crowned with a gilded harmika and surrounded by prayer wheels and monastic shrines.",
    image: "/images/heritage/swayambhunath.jpg",
    imageAlt:
      "Swayambhunath Stupa with gilded spire and prayer flags overlooking Kathmandu",
  },
  {
    id: "boudhanath",
    name: "Boudhanath",
    location: "Kathmandu",
    eraOrStatus: "UNESCO World Heritage Site",
    architectureStyle: "Monumental Mandala Stupa",
    shortDescription:
      "One of the largest spherical stupas in the world, serving as a vibrant center of Himalayan Buddhism surrounded by monasteries.",
    image: "/images/kathmandu.jpg",
    imageAlt:
      "Boudhanath Stupa with gilded spire and colorful prayer flags in Kathmandu",
  },
  {
    id: "pashupatinath",
    name: "Pashupatinath",
    location: "Banks of the Bagmati River, Kathmandu",
    eraOrStatus: "UNESCO World Heritage Site",
    architectureStyle: "Two-Tiered Gilded Copper & Silver Pagoda",
    shortDescription:
      "Nepal's most revered Hindu temple complex dedicated to Lord Shiva, featuring pagoda shrines and stone ghats along the sacred Bagmati River.",
    image: "/images/heritage/pashupatinath.jpg",
    imageAlt:
      "Pashupatinath Temple complex along the Bagmati River in Kathmandu",
  },
  {
    id: "changu-narayan",
    name: "Changu Narayan",
    location: "Bhaktapur Ridge",
    eraOrStatus: "UNESCO World Heritage Site",
    architectureStyle: "Licchavi-Era Pagoda & Stone Inscriptions",
    shortDescription:
      "Considered the oldest continuously worshipped Hindu temple in Nepal, housing 5th-century stone sculptures and Lichhavi inscriptions.",
    image: "/images/heritage/changu-narayan.jpg",
    imageAlt:
      "Changu Narayan Temple courtyard with traditional pagoda roof and stone carvings",
  },
  {
    id: "lumbini",
    name: "Lumbini",
    location: "Rupandehi, Southern Terai",
    eraOrStatus: "UNESCO World Heritage Site",
    architectureStyle: "Maya Devi Temple & Sacred Garden",
    shortDescription:
      "The sacred birthplace of Siddhartha Gautama (Lord Buddha), featuring the Maya Devi Temple, Ashoka Pillar, Puskarini pool, and global monasteries.",
    image: "/images/lumbini.jpg",
    imageAlt:
      "Maya Devi Temple and Sacred Garden reflection pool in Lumbini, Nepal",
  },
  {
    id: "janaki-mandir",
    name: "Janaki Mandir",
    location: "Janakpur, Mithila",
    eraOrStatus: "Iconic Mithila Heritage Monument",
    architectureStyle: "Mughal-Rajput & Maithil Marble Palace-Temple",
    shortDescription:
      "Grand three-story white marble and stone temple dedicated to Goddess Sita (Janaki), celebrated for its 60 rooms, ornate domes, and Mithila art.",
    image: "/images/heritage/janaki-mandir.jpg",
    imageAlt:
      "Janaki Mandir white marble palace-temple with ornate domes in Janakpur",
  },
  {
    id: "muktinath",
    name: "Muktinath",
    location: "Mustang District (3,710 m)",
    eraOrStatus: "Sacred Himalayan Pilgrimage Site",
    architectureStyle: "High-Altitude Pagoda & 108 Waterspouts",
    shortDescription:
      "Revered by both Hindus and Buddhists beneath the Thorong La pass, famed for its 108 bull-headed waterspouts and eternal natural gas flame.",
    image: "/images/heritage/muktinath.jpg",
    imageAlt:
      "Muktinath Temple set against high Mustang Himalayan peaks at 3,710 meters",
  },
];
