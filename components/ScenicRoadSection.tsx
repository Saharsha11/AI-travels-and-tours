"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { FadeUp } from "./MotionPrimitives";

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

const ROAD_PATH =
  "M 55 95 C 190 95, 220 45, 340 55 C 460 65, 480 145, 620 140 C 760 135, 790 55, 920 65 C 1020 72, 1080 105, 1145 95";

const MARKERS = [
  { name: "Kathmandu", alt: "1,400 m", x: 75, y: 126 },
  { name: "Pokhara", alt: "822 m", x: 340, y: 86 },
  { name: "Chitwan", alt: "150 m", x: 620, y: 170 },
  { name: "Upper Mustang", alt: "3,840 m", x: 920, y: 96 },
  { name: "Everest BC", alt: "5,364 m", x: 1130, y: 126 },
];

export function ScenicRoadSection() {
  const containerRef = useRef<HTMLElement | null>(null);
  const busRef = useRef<SVGGElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (!busRef.current || !containerRef.current) return;

      gsap.to(busRef.current, {
        motionPath: {
          path: ROAD_PATH,
          autoRotate: true,
          alignOrigin: [0.5, 0.5],
        },
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          end: "bottom 25%",
          scrub: 1,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="border-y border-navy/10 bg-emerald-50/40 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeUp className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-heading text-2xl font-bold text-navy sm:text-3xl">
              From Kathmandu Valleys to High Himalayan Passes
            </h2>
          </div>
          <p className="max-w-md text-sm text-navy/70">
            Scroll down to watch our tourist coach bus travel across
            Nepal&apos;s iconic elevation zones.
          </p>
        </FadeUp>

        <FadeUp
          direction="scale"
          delay={0.1}
          className="mt-8 overflow-hidden rounded-3xl bg-white p-4 shadow-md ring-1 ring-navy/10 sm:p-6"
        >
          <svg
            viewBox="0 0 1200 195"
            className="w-full h-auto"
            role="img"
            aria-label="Winding mountain road with tourist bus showing Kathmandu, Pokhara, Chitwan, Upper Mustang, and Everest Base Camp"
          >
            <path
              d="M0 155 L180 85 L310 125 L480 65 L650 120 L830 50 L980 105 L1120 45 L1200 90 L1200 195 L0 195 Z"
              fill="#ecfdf5"
            />
            <path
              d={ROAD_PATH}
              fill="none"
              stroke="#064e3b"
              strokeWidth="16"
              strokeLinecap="round"
            />
            <path
              d={ROAD_PATH}
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2"
              strokeDasharray="10 10"
              strokeLinecap="round"
              opacity="0.85"
            />

            {MARKERS.map((m) => (
              <g key={m.name}>
                <circle
                  cx={m.x}
                  cy={m.y - 31}
                  r="5"
                  fill="#16a34a"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                />
                <text
                  x={m.x}
                  y={m.y}
                  textAnchor="middle"
                  className="fill-navy text-[12px] font-semibold"
                >
                  {m.name}
                </text>
                <text
                  x={m.x}
                  y={m.y + 14}
                  textAnchor="middle"
                  className="fill-sky text-[10px] font-medium"
                >
                  {m.alt}
                </text>
              </g>
            ))}

            {/* Tourist Coach Bus SVG */}
            <g ref={busRef} transform="translate(55, 95)">
              {/* Bus Body */}
              <rect
                x="-26"
                y="-20"
                width="52"
                height="22"
                rx="5"
                fill="#16a34a"
                stroke="#064e3b"
                strokeWidth="1.5"
              />
              {/* Roof AC unit */}
              <rect
                x="-10"
                y="-23"
                width="16"
                height="3.5"
                rx="1.5"
                fill="#FFFFFF"
                stroke="#064e3b"
                strokeWidth="1"
              />
              {/* Side Accent Stripe */}
              <rect x="-25" y="-5" width="50" height="3.5" fill="#d97706" />
              {/* Panoramic Passenger Windows */}
              <rect x="-22" y="-17" width="9" height="8" rx="1.5" fill="#ecfdf5" />
              <rect x="-11" y="-17" width="9" height="8" rx="1.5" fill="#ecfdf5" />
              <rect x="0" y="-17" width="9" height="8" rx="1.5" fill="#ecfdf5" />
              {/* Front Windshield */}
              <path
                d="M12 -17 H22 Q24 -17 24 -14 V-7 H12 Z"
                fill="#dcfce7"
              />
              {/* Headlight */}
              <circle cx="24" cy="-2.5" r="2" fill="#eab308" />
              {/* Wheels */}
              <circle cx="-15" cy="3" r="4.8" fill="#064e3b" />
              <circle cx="-15" cy="3" r="2" fill="#FFFFFF" />
              <circle cx="15" cy="3" r="4.8" fill="#064e3b" />
              <circle cx="15" cy="3" r="2" fill="#FFFFFF" />
            </g>
          </svg>
        </FadeUp>
      </div>
    </section>
  );
}
