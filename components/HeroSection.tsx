"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Calendar, Compass, MapPin, Search } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { PrayerFlagsAccent } from "./HeritageArt";

gsap.registerPlugin(ScrollTrigger);

const HeroGlobe3D = dynamic(
  () => import("./HeroGlobe3D").then((mod) => mod.HeroGlobe3D),
  {
    ssr: false,
    loading: () => (
      <div className="h-44 w-44 md:h-64 md:w-64 lg:h-80 lg:w-80" aria-hidden="true" />
    ),
  }
);

export function HeroSection() {
  const router = useRouter();
  const sectionRef = useRef<HTMLElement | null>(null);
  const farRangeRef = useRef<SVGGElement | null>(null);
  const heritageLayerRef = useRef<SVGGElement | null>(null);

  const [destination, setDestination] = useState("");
  const [activity, setActivity] = useState("");
  const [season, setSeason] = useState("March – May");

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (farRangeRef.current && sectionRef.current) {
        gsap.to(farRangeRef.current, {
          y: 36,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
      if (heritageLayerRef.current && sectionRef.current) {
        gsap.to(heritageLayerRef.current, {
          y: 18,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (destination) {
      router.push("/destinations");
    } else {
      router.push("/packages");
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#064e3b] text-white"
    >
      {/* Single Full-Bleed Nepal Hero Image (no gradients) */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Image
          src="/images/everest-base-camp.jpg"
          alt="Everest Base Camp and Himalayan peaks in Nepal"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      {/* Solid Deep Forest Scrim for Clean Contrast */}
      <div
        className="pointer-events-none absolute inset-0 bg-[#064e3b]/75"
        aria-hidden="true"
      />

      {/* Shadow-like Nepali Heritage Infrastructure Skyline */}
      <div
        className="pointer-events-none absolute inset-0 select-none"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1200 600"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
        >
          {/* Far Shadow Layer: Himalayas */}
          <g ref={farRangeRef} opacity="0.5">
            <path
              d="M0 455 L95 375 L185 415 L310 325 L425 390 L555 290 L635 350 L745 245 L805 278 L875 225 L955 305 L1065 265 L1145 325 L1200 300 L1200 600 L0 600 Z"
              fill="#04392b"
            />
          </g>

          {/* Midground Shadow Layer: Realistic Heritage Infrastructure */}
          <g ref={heritageLayerRef}>
            <path
              d="M0 515 L130 450 L270 485 L410 435 L560 480 L710 430 L860 475 L1020 410 L1140 455 L1200 435 L1200 600 L0 600 Z"
              fill="#022c22"
              opacity="0.85"
            />

            {/* Dharahara Tower Shadow Silhouette (Left) */}
            <g transform="translate(95, 298)" fill="#02241c" opacity="0.9">
              {/* Base plinth */}
              <rect x="6" y="182" width="44" height="22" />
              {/* Main cylindrical tower shaft */}
              <polygon points="14,182 42,182 37,56 19,56" />
              {/* Viewing balcony */}
              <rect x="11" y="50" width="34" height="8" rx="1" />
              {/* Upper lantern / cupola */}
              <rect x="21" y="34" width="14" height="16" />
              <path d="M19 34 C19 22 37 22 37 34 Z" />
              {/* Spire */}
              <polygon points="28,8 25,24 31,24" />
            </g>

            {/* Multi-tiered Pagoda Temple Shadow (Center-Right) */}
            <g transform="translate(720, 355)" fill="#02241c" opacity="0.92">
              <rect x="4" y="128" width="112" height="18" />
              <rect x="14" y="112" width="92" height="16" />
              <rect x="22" y="98" width="76" height="14" />
              <polygon points="4,98 116,98 98,78 22,78" />
              <rect x="30" y="64" width="60" height="14" />
              <polygon points="14,64 106,64 90,46 30,46" />
              <rect x="38" y="34" width="44" height="12" />
              <polygon points="24,34 96,34 78,18 42,18" />
              <polygon points="60,2 53,18 67,18" />
            </g>

            {/* Swayambhunath Stupa Shadow (Right) */}
            <g transform="translate(930, 305)" fill="#02241c" opacity="0.95">
              <path d="M-40 155 Q 68 98 195 152 L 195 230 L -40 230 Z" />
              <rect x="10" y="116" width="120" height="16" />
              <path d="M22 116 C22 64, 118 64, 118 116 Z" />
              <rect x="52" y="54" width="36" height="20" />
              <polygon points="70,12 54,54 86,54" />
              <rect x="64" y="7" width="12" height="5" />
              <rect x="68" y="0" width="4" height="8" />
            </g>
          </g>
        </svg>
      </div>

      {/* Foreground Content + Real 3D Earth */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-16 sm:px-6 sm:pt-20 lg:px-8 lg:pb-24 lg:pt-24">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <PrayerFlagsAccent className="mb-4" />

            <h1 className="mt-2 font-heading text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Journey Across Nepal&apos;s{" "}
              <strong className="font-bold text-emerald-300">Himalayas</strong>, Sacred
              Heritage &amp;{" "}
              <strong className="font-bold text-amber-400">Wilderness</strong>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-emerald-50/90 sm:text-lg">
              From Mount Everest (5,364 m) and Swayambhunath to Kathmandu,
              Patan, Bhaktapur, Lumbini, Janaki Mandir, Pokhara, and Chitwan
              National Park.
            </p>
          </div>

          <div className="flex justify-center lg:col-span-4 lg:justify-end">
            <HeroGlobe3D />
          </div>
        </div>

        {/* Search Bar (UI Only) */}
        <form
          onSubmit={handleSearch}
          className="mt-8 rounded-2xl bg-white/95 p-3 shadow-2xl ring-1 ring-white/40 backdrop-blur-md sm:p-4"
          aria-label="Trip finder"
        >
          <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
            <label className="flex items-center gap-3 rounded-xl border border-navy/10 bg-emerald-50/50 px-3.5 py-2.5">
              <MapPin className="h-5 w-5 shrink-0 text-sky" />
              <div className="w-full">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-navy/60">
                  Destination
                </div>
                <select
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full bg-transparent text-sm font-semibold text-navy focus:outline-none"
                >
                  <option value="">All Nepal Regions</option>
                  <option value="kathmandu">Kathmandu Valley</option>
                  <option value="pokhara">Pokhara</option>
                  <option value="ebc">Everest Base Camp</option>
                  <option value="abc">Annapurna Base Camp</option>
                  <option value="chitwan">Chitwan National Park</option>
                  <option value="lumbini">Lumbini</option>
                  <option value="mustang">Upper Mustang</option>
                  <option value="rara">Rara Lake</option>
                </select>
              </div>
            </label>

            <label className="flex items-center gap-3 rounded-xl border border-navy/10 bg-emerald-50/50 px-3.5 py-2.5">
              <Compass className="h-5 w-5 shrink-0 text-sky" />
              <div className="w-full">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-navy/60">
                  Activity
                </div>
                <select
                  value={activity}
                  onChange={(e) => setActivity(e.target.value)}
                  className="w-full bg-transparent text-sm font-semibold text-navy focus:outline-none"
                >
                  <option value="">Any Activity</option>
                  {SITE_CONFIG.activities.map((act) => (
                    <option key={act} value={act.toLowerCase()}>
                      {act}
                    </option>
                  ))}
                </select>
              </div>
            </label>

            <label className="flex items-center gap-3 rounded-xl border border-navy/10 bg-emerald-50/50 px-3.5 py-2.5">
              <Calendar className="h-5 w-5 shrink-0 text-sky" />
              <div className="w-full">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-navy/60">
                  Best Season
                </div>
                <select
                  value={season}
                  onChange={(e) => setSeason(e.target.value)}
                  className="w-full bg-transparent text-sm font-semibold text-navy focus:outline-none"
                >
                  <option value="March – May">Spring (Mar – May)</option>
                  <option value="September – November">
                    Autumn (Sep – Nov)
                  </option>
                  <option value="Year-round">Year-round Cultural</option>
                </select>
              </div>
            </label>

            <button
              type="submit"
              className="group flex items-center justify-center gap-2 rounded-xl bg-sky px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-navy active:scale-[0.97]"
            >
              <Search className="h-4 w-4" />
              Explore Trips
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
