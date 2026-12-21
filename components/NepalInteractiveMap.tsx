"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  Compass,
  MapPin,
  Mountain,
  RotateCcw,
  X,
  ZoomIn,
} from "lucide-react";
import { NEPAL_BORDER_PATH, NEPAL_LOC_COORDS } from "@/data/nepalMapPaths";
import { FadeUp } from "./MotionPrimitives";

interface MapLocation {
  id: keyof typeof NEPAL_LOC_COORDS;
  name: string;
  shortLabel: string;
  region: string;
  category: string;
  elevation: string;
  bestSeason: string;
  description: string;
  activities: string[];
  image: string;
  imageAlt: string;
  href: string;
  labelOffset: [number, number];
}

const MAP_LOCATIONS: MapLocation[] = [
  {
    id: "rara-lake",
    name: "Rara Lake",
    shortLabel: "Rara Lake",
    region: "Mugu, Far-West Nepal",
    category: "Wildlife",
    elevation: "2,990 m",
    bestSeason: "Mar–May & Sep–Nov",
    description:
      "Nepal's largest alpine lake, set inside remote Rara National Park amidst blue pine forests and snow-dusted Himalayan ridges.",
    activities: ["Lakeside Trekking", "Boating", "Wildlife Spotting"],
    image: "/images/rara-lake.jpg",
    imageAlt: "Deep turquoise waters of Rara Lake framed by pine forests",
    href: "/packages/rara-lake-wilderness-escape",
    labelOffset: [-10, -30],
  },
  {
    id: "upper-mustang",
    name: "Upper Mustang",
    shortLabel: "Upper Mustang",
    region: "Trans-Himalaya",
    category: "Adventure",
    elevation: "3,840 m",
    bestSeason: "Mar–May & Sep–Nov",
    description:
      "An arid, wind-carved Himalayan kingdom behind the Annapurnas with ancient sky caves, red cliffs, and the walled city of Lo Manthang.",
    activities: ["Overland 4WD Safari", "Trekking", "Cave Exploration"],
    image: "/images/upper-mustang.jpg",
    imageAlt: "Dramatic red canyons and whitewashed village in Upper Mustang",
    href: "/packages/upper-mustang-jeep-expedition",
    labelOffset: [0, -30],
  },
  {
    id: "muktinath",
    name: "Muktinath Temple",
    shortLabel: "Muktinath",
    region: "Mustang District",
    category: "Heritage",
    elevation: "3,710 m",
    bestSeason: "Mar–May & Sep–Nov",
    description:
      "Sacred Himalayan pilgrimage site revered by both Hindus and Buddhists, famed for its 108 waterspouts and eternal natural flame.",
    activities: ["Pilgrimage", "Cultural Tour", "Mountain Views"],
    image: "/images/heritage/muktinath.jpg",
    imageAlt: "Muktinath Temple set against high Mustang Himalayan peaks",
    href: "/heritage",
    labelOffset: [-74, -8],
  },
  {
    id: "annapurna-bc",
    name: "Annapurna Base Camp",
    shortLabel: "Annapurna BC",
    region: "Annapurna Sanctuary",
    category: "Trekking",
    elevation: "4,130 m",
    bestSeason: "Mar–May & Sep–Nov",
    description:
      "Trek through rhododendron forests and Gurung villages into a dramatic 360-degree amphitheater of towering Himalayan peaks.",
    activities: ["Trekking", "Hot Springs", "Sunrise Panoramas"],
    image: "/images/annapurna-base-camp.jpg",
    imageAlt: "Annapurna Sanctuary surrounded by snow-covered peaks",
    href: "/packages/annapurna-base-camp-sanctuary",
    labelOffset: [80, -4],
  },
  {
    id: "pokhara",
    name: "Pokhara",
    shortLabel: "Pokhara",
    region: "Gandaki Province",
    category: "Adventure",
    elevation: "822 m",
    bestSeason: "Mar–May & Sep–Nov",
    description:
      "Lakeside gateway to the Annapurnas, famed for tranquil Phewa Lake, Sarangkot sunrises, paragliding, and white-water rafting.",
    activities: ["Paragliding", "Phewa Boating", "Rafting"],
    image: "/images/pokhara.jpg",
    imageAlt: "Colorful wooden boats on Phewa Lake in Pokhara",
    href: "/destinations",
    labelOffset: [-64, 24],
  },
  {
    id: "lumbini",
    name: "Lumbini",
    shortLabel: "Lumbini",
    region: "Rupandehi, Southern Terai",
    category: "Heritage",
    elevation: "150 m",
    bestSeason: "Mar–May & Sep–Nov",
    description:
      "The sacred birthplace of Siddhartha Gautama (Lord Buddha), featuring Maya Devi Temple, the Ashoka Pillar, and international monasteries.",
    activities: ["Sacred Garden Tour", "Meditation", "Cycling"],
    image: "/images/lumbini.jpg",
    imageAlt: "Maya Devi Temple and Sacred Garden reflection pool in Lumbini",
    href: "/heritage",
    labelOffset: [-18, 28],
  },
  {
    id: "chitwan",
    name: "Chitwan National Park",
    shortLabel: "Chitwan",
    region: "Central Terai",
    category: "Wildlife",
    elevation: "150 m",
    bestSeason: "Mar–May & Sep–Nov",
    description:
      "UNESCO-listed subtropical sanctuary sheltering greater one-horned rhinoceros, Bengal tigers, gharials, and over 500 bird species.",
    activities: ["Jungle Safari", "Canoeing", "Birdwatching"],
    image: "/images/chitwan.jpg",
    imageAlt: "Greater one-horned rhinoceros in Chitwan National Park",
    href: "/packages/chitwan-lumbini-wildlife-heritage",
    labelOffset: [0, 30],
  },
  {
    id: "kathmandu",
    name: "Kathmandu Valley",
    shortLabel: "Kathmandu",
    region: "Central Nepal",
    category: "Culture & UNESCO",
    elevation: "1,400 m",
    bestSeason: "Mar–May & Sep–Nov",
    description:
      "Home to Kathmandu, Patan & Bhaktapur Durbar Squares, Swayambhunath, Boudhanath, Pashupatinath, and Changu Narayan.",
    activities: ["UNESCO Heritage", "Mountain Flight", "Newari Cuisine"],
    image: "/images/kathmandu.jpg",
    imageAlt: "Boudhanath Stupa with prayer flags in Kathmandu Valley",
    href: "/heritage",
    labelOffset: [64, -26],
  },
  {
    id: "janakpur",
    name: "Janaki Mandir",
    shortLabel: "Janakpur",
    region: "Janakpur, Mithila",
    category: "Heritage",
    elevation: "74 m",
    bestSeason: "Oct–Mar",
    description:
      "Grand three-story white marble and stone palace-temple dedicated to Goddess Sita, celebrated for its ornate domes and Mithila art.",
    activities: ["Temple Visit", "Mithila Art", "Cultural Walk"],
    image: "/images/heritage/janaki-mandir.jpg",
    imageAlt: "Janaki Mandir white marble palace-temple in Janakpur",
    href: "/heritage",
    labelOffset: [68, 4],
  },
  {
    id: "everest-bc",
    name: "Everest Base Camp",
    shortLabel: "Everest BC",
    region: "Khumbu, Solukhumbu",
    category: "Trekking",
    elevation: "5,364 m",
    bestSeason: "Mar–May & Sep–Nov",
    description:
      "Follow legendary Sherpa trails through Namche Bazaar and Tengboche Monastery to stand beneath the Khumbu Icefall and Mount Everest.",
    activities: ["High-Altitude Trek", "Mountain Flight", "Monasteries"],
    image: "/images/everest-base-camp.jpg",
    imageAlt: "Everest Base Camp tents beneath the Khumbu Icefall",
    href: "/packages/everest-base-camp-trek",
    labelOffset: [16, -32],
  },
];

export function NepalInteractiveMap() {
  const prefersReduced = useReducedMotion();
  const [activeId, setActiveId] = useState<MapLocation["id"] | null>(null);

  const selected = activeId
    ? MAP_LOCATIONS.find((loc) => loc.id === activeId) ?? null
    : null;

  const toggleLocation = (id: MapLocation["id"]) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  const selectedCoords = selected ? NEPAL_LOC_COORDS[selected.id] : null;
  const zoomScale = selectedCoords ? 2.2 : 1;
  const offsetXPercent = selectedCoords
    ? ((500 - selectedCoords[0]) / 1000) * 100
    : 0;
  const offsetYPercent = selectedCoords
    ? ((280 - selectedCoords[1]) / 560) * 100
    : 0;

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#f0f8ff] via-[#f7fbff] to-white py-16 text-navy sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeUp className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-heading text-2xl font-bold text-navy sm:text-4xl">
              Explore Nepal&apos;s Iconic Regions
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-navy/70">
              Click any location pinpoint on the map to zoom in and view details.
              Click it again to zoom back out.
            </p>
          </div>

          {selected && (
            <button
              type="button"
              onClick={() => setActiveId(null)}
              className="inline-flex items-center gap-2 rounded-full border border-navy/15 bg-white px-4 py-2 text-xs font-semibold text-navy shadow-sm transition-colors hover:border-sky hover:text-sky active:scale-95"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Zoom Out (Full Nepal)
            </button>
          )}
        </FadeUp>

        {/* Quick Location Pills */}
        <div className="mt-5 flex flex-wrap gap-2">
          {MAP_LOCATIONS.map((loc) => {
            const active = activeId === loc.id;
            return (
              <button
                key={loc.id}
                type="button"
                onClick={() => toggleLocation(loc.id)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all active:scale-95 ${
                  active
                    ? "border-navy bg-navy text-white shadow-sm"
                    : "border-navy/10 bg-white text-navy/80 hover:border-sky hover:text-sky"
                }`}
              >
                {loc.name}
              </button>
            );
          })}
        </div>

        {/* Clean White Map Card Container */}
        <div className="relative mt-6 overflow-hidden rounded-3xl bg-white p-3 shadow-lg ring-1 ring-navy/10 sm:p-5">
          <div
            onClick={(e) => {
              if (e.target === e.currentTarget && activeId) {
                setActiveId(null);
              }
            }}
            className="relative h-[420px] w-full overflow-hidden rounded-2xl bg-gradient-to-b from-[#edf6fd] via-[#f6fafe] to-white sm:h-[520px] lg:h-[580px]"
          >
            {/* Compass Rose (Top Left) */}
            <div
              className="pointer-events-none absolute left-4 top-4 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/85 shadow-sm ring-1 ring-navy/10 backdrop-blur-sm"
              aria-hidden="true"
            >
              <svg viewBox="0 0 40 40" className="h-9 w-9">
                <circle cx="20" cy="20" r="17" fill="none" stroke="#0B2545" strokeOpacity="0.15" strokeWidth="1" />
                <polygon points="20,4 23,18 20,15 17,18" fill="#FF7A30" />
                <polygon points="20,36 23,22 20,25 17,22" fill="#0B2545" opacity="0.35" />
                <text x="20" y="10" textAnchor="middle" className="fill-navy text-[6px] font-bold">
                  N
                </text>
              </svg>
            </div>

            <motion.div
              animate={
                prefersReduced
                  ? undefined
                  : {
                      scale: zoomScale,
                      x: `${offsetXPercent * zoomScale}%`,
                      y: `${offsetYPercent * zoomScale}%`,
                    }
              }
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full origin-center"
            >
              <svg
                viewBox="0 0 1000 560"
                className="h-full w-full select-none"
                role="img"
                aria-label="Interactive topographic map of Nepal with rivers, mountains, and clickable tourist locations"
                onClick={(e) => {
                  if (e.target === e.currentTarget && activeId) {
                    setActiveId(null);
                  }
                }}
              >
                <defs>
                  <linearGradient
                    id="nepalTerrain"
                    x1="0.2"
                    y1="0"
                    x2="0.6"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#eef6fc" />
                    <stop offset="32%" stopColor="#dbeafe" />
                    <stop offset="62%" stopColor="#e8e2d5" />
                    <stop offset="100%" stopColor="#cfe3d0" />
                  </linearGradient>

                  <filter
                    id="nepalRaisedShadow"
                    x="-8%"
                    y="-8%"
                    width="116%"
                    height="122%"
                  >
                    <feDropShadow
                      dx="0"
                      dy="10"
                      stdDeviation="12"
                      floodColor="#0B2545"
                      floodOpacity="0.14"
                    />
                    <feDropShadow
                      dx="0"
                      dy="3"
                      stdDeviation="3"
                      floodColor="#0B2545"
                      floodOpacity="0.08"
                    />
                  </filter>

                  <filter
                    id="pinGlow"
                    x="-50%"
                    y="-50%"
                    width="200%"
                    height="200%"
                  >
                    <feDropShadow
                      dx="0"
                      dy="2"
                      stdDeviation="3.5"
                      floodColor="#FF7A30"
                      floodOpacity="0.45"
                    />
                  </filter>

                  <clipPath id="nepalClip">
                    <path d={NEPAL_BORDER_PATH} />
                  </clipPath>
                </defs>

                {/* Faint Background Topographic Contour Lines */}
                <g
                  fill="none"
                  stroke="#0B2545"
                  strokeOpacity="0.045"
                  strokeWidth="1.2"
                >
                  <path d="M-40 120 Q 220 75 480 140 T 1040 180" />
                  <path d="M-40 205 Q 250 155 510 220 T 1040 265" />
                  <path d="M-40 295 Q 280 245 540 310 T 1040 355" />
                  <path d="M-40 390 Q 300 345 570 405 T 1040 445" />
                  <path d="M-40 475 Q 320 435 600 490 T 1040 520" />
                </g>

                {/* Subtle 3D Base Extrusion Layer */}
                <path
                  d={NEPAL_BORDER_PATH}
                  transform="translate(0, 5)"
                  fill="#cbd5e1"
                  opacity="0.45"
                />

                {/* Nepal Terrain Map */}
                <g filter="url(#nepalRaisedShadow)">
                  <path
                    d={NEPAL_BORDER_PATH}
                    fill="url(#nepalTerrain)"
                    onClick={() => {
                      if (activeId) setActiveId(null);
                    }}
                  />

                  {/* Geographic Details Clipped Inside Nepal */}
                  <g clipPath="url(#nepalClip)" className="pointer-events-none">
                    {/* Inner Elevation Contour Bands */}
                    <path
                      d="M 80 150 Q 320 190 540 260 T 910 320"
                      fill="none"
                      stroke="#0B2545"
                      strokeOpacity="0.08"
                      strokeWidth="1"
                      strokeDasharray="4 4"
                    />
                    <path
                      d="M 90 205 Q 340 250 560 325 T 890 395"
                      fill="none"
                      stroke="#0B2545"
                      strokeOpacity="0.08"
                      strokeWidth="1"
                      strokeDasharray="4 4"
                    />

                    {/* Subtle Northern Mountain Line Art */}
                    <g
                      fill="none"
                      stroke="#0B2545"
                      strokeOpacity="0.18"
                      strokeWidth="1.3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M120 96 L145 76 L170 98 L205 72 L232 102" />
                      <path d="M265 112 L292 88 L320 118 L352 94 L378 124" />
                      <path d="M440 148 L472 120 L504 152 L538 126 L568 158" />
                      <path d="M620 185 L652 158 L684 190 L718 164 L748 196" />
                      <path d="M775 210 L812 178 L845 214 L878 188 L905 222" />
                    </g>

                    {/* Famous Himalayan Peak Triangles */}
                    <g fill="#0B2545" opacity="0.35">
                      <polygon points="360,152 365,142 370,152" />
                      <polygon points="560,210 565,200 570,210" />
                      <polygon points="824,296 829,286 834,296" />
                    </g>
                  </g>

                  {/* Thin Deep Navy Outline */}
                  <path
                    d={NEPAL_BORDER_PATH}
                    fill="none"
                    stroke="#0B2545"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                    className="pointer-events-none"
                  />
                </g>

                {/* Interactive Sunset Orange Pinpoints + Leader-Line Tags */}
                {MAP_LOCATIONS.map((loc) => {
                  const [x, y] = NEPAL_LOC_COORDS[loc.id];
                  const [dx, dy] = loc.labelOffset;
                  const active = activeId === loc.id;
                  const tagWidth = loc.shortLabel.length * 6.5 + 16;

                  return (
                    <g
                      key={loc.id}
                      transform={`translate(${x}, ${y})`}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleLocation(loc.id);
                      }}
                      className="group/pin cursor-pointer"
                      role="button"
                      tabIndex={0}
                      aria-label={
                        active
                          ? `Zoom out from ${loc.name}`
                          : `Zoom to ${loc.name}`
                      }
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          toggleLocation(loc.id);
                        }
                      }}
                    >
                      <line
                        x1="0"
                        y1="0"
                        x2={dx}
                        y2={dy}
                        stroke="#0B2545"
                        strokeOpacity={active ? 0.55 : 0.3}
                        strokeWidth="1"
                        className={active ? "block" : "hidden sm:block"}
                      />

                      <g
                        transform={`translate(${dx}, ${dy})`}
                        className={active ? "block" : "hidden sm:block"}
                      >
                        <rect
                          x={-tagWidth / 2}
                          y="-10"
                          width={tagWidth}
                          height="20"
                          rx="6"
                          fill="#FFFFFF"
                          stroke={active ? "#FF7A30" : "#0B2545"}
                          strokeOpacity={active ? 1 : 0.16}
                          strokeWidth={active ? 1.5 : 1}
                          className="transition-all group-hover/pin:stroke-[#FF7A30] group-hover/pin:stroke-opacity-100"
                        />
                        <text
                          y="3.5"
                          textAnchor="middle"
                          className="fill-[#0B2545] text-[10px] font-semibold"
                        >
                          {loc.shortLabel}
                        </text>
                      </g>

                      <g
                        filter="url(#pinGlow)"
                        className="transition-transform duration-200 group-hover/pin:-translate-y-1"
                      >
                        {active && (
                          <circle
                            r="12"
                            fill="#FF7A30"
                            opacity="0.22"
                          />
                        )}
                        <circle
                          r={active ? 7.5 : 6}
                          fill="#FF7A30"
                          stroke="#FFFFFF"
                          strokeWidth="2"
                        />
                        <circle r={active ? 2.4 : 1.8} fill="#FFFFFF" />
                      </g>
                    </g>
                  );
                })}
              </svg>
            </motion.div>

            {/* Neat Floating Hint Pill */}
            <div className="pointer-events-none absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-navy shadow-sm ring-1 ring-navy/10 backdrop-blur-sm">
              <ZoomIn className="h-3.5 w-3.5 text-sunset" />
              {selected
                ? `Zoomed on ${selected.name} — click pin again to zoom out`
                : "Click any location to zoom in"}
            </div>

            {/* Animated Floating Popup Card when a Location is Selected */}
            <AnimatePresence>
              {selected && (
                <motion.div
                  key={selected.id}
                  initial={
                    prefersReduced
                      ? false
                      : { opacity: 0, scale: 0.88, y: 18 }
                  }
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={
                    prefersReduced
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.9, y: 14 }
                  }
                  transition={{
                    type: "spring",
                    stiffness: 340,
                    damping: 26,
                  }}
                  onClick={(e) => e.stopPropagation()}
                  className="absolute bottom-3 right-3 z-20 w-[calc(100%-1.5rem)] max-w-sm overflow-hidden rounded-2xl bg-white/95 text-navy shadow-2xl ring-1 ring-navy/15 backdrop-blur-md sm:bottom-5 sm:right-5"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100">
                    <Image
                      src={selected.image}
                      alt={selected.imageAlt}
                      fill
                      sizes="384px"
                      className="object-cover"
                    />
                    <div className="absolute left-3 top-3 rounded-full bg-navy/85 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur-sm">
                      {selected.category}
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveId(null)}
                      aria-label="Close popup and zoom out"
                      className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-navy shadow-sm transition-colors hover:bg-slate-100"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="p-4">
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold text-sky">
                      <div className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" />
                        {selected.region}
                      </div>
                      <div className="inline-flex items-center gap-1 text-navy/80">
                        <Mountain className="h-3.5 w-3.5 text-sunset" />
                        {selected.elevation}
                      </div>
                    </div>

                    <h3 className="mt-1 font-heading text-lg font-bold text-navy">
                      {selected.name}
                    </h3>

                    <p className="mt-1.5 text-xs leading-relaxed text-navy/75">
                      {selected.description}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {selected.activities.map((act) => (
                        <div
                          key={act}
                          className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-navy/80"
                        >
                          <Compass className="h-3 w-3 text-sunset" />
                          {act}
                        </div>
                      ))}
                    </div>

                    <div className="mt-3.5 flex items-center justify-between border-t border-navy/10 pt-3">
                      <div className="inline-flex items-center gap-1 text-[11px] font-medium text-navy/70">
                        <Calendar className="h-3.5 w-3.5 text-sky" />
                        {selected.bestSeason}
                      </div>
                      <Link
                        href={selected.href}
                        className="group inline-flex items-center gap-1 rounded-full bg-sunset px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition-all hover:bg-sunset/90 active:scale-95"
                      >
                        Explore More
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
