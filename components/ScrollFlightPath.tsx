"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

const CURVED_PATH =
  "M 70 20 C 260 120, 40 280, 110 420 C 170 530, 40 680, 95 820";

export function ScrollFlightPath() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const planeRef = useRef<SVGGElement | null>(null);
  const trailRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !containerRef.current) return;

    const ctx = gsap.context(() => {
      if (!planeRef.current || !trailRef.current) return;
      const len = trailRef.current.getTotalLength();

      gsap.set(trailRef.current, {
        strokeDasharray: "6 8",
        strokeDashoffset: len,
      });

      gsap.to(planeRef.current, {
        motionPath: {
          path: CURVED_PATH,
          autoRotate: true,
          alignOrigin: [0.5, 0.5],
        },
        ease: "none",
        scrollTrigger: {
          trigger: document.body,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
        },
      });

      gsap.to(trailRef.current, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: document.body,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed right-2 top-20 bottom-12 z-20 hidden w-36 opacity-80 xl:block"
      aria-hidden="true"
    >
      <svg viewBox="0 0 180 850" className="h-full w-full" fill="none">
        <path
          ref={trailRef}
          d={CURVED_PATH}
          stroke="#16a34a"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <g ref={planeRef} transform="translate(70, 20)">
          <path
            d="M22 0 C22 -2.6 15 -3.4 4 -3.4 L-16 -2.6 L-22 0 L-16 2.6 L4 3.4 C15 3.4 22 2.6 22 0 Z"
            fill="#FFFFFF"
            stroke="#064e3b"
            strokeWidth="1"
          />
          <path d="M16 -1.5 Q19 0 16 1.5 L14 1.2 L14 -1.2 Z" fill="#064e3b" />
          <path
            d="M5 -3 L-6 -19 L-11 -19 L-3 -3 Z M5 3 L-6 19 L-11 19 L-3 3 Z"
            fill="#16a34a"
            stroke="#064e3b"
            strokeWidth="0.9"
            strokeLinejoin="round"
          />
          <rect x="-1" y="-10.5" width="6" height="3" rx="1.2" fill="#064e3b" />
          <rect x="-1" y="7.5" width="6" height="3" rx="1.2" fill="#064e3b" />
          <path
            d="M-14 -2 L-19 -8.5 L-22 -8.5 L-18 -2 Z M-14 2 L-19 8.5 L-22 8.5 L-18 2 Z"
            fill="#d97706"
            stroke="#064e3b"
            strokeWidth="0.8"
          />
          <line
            x1="-14"
            y1="0"
            x2="-21"
            y2="0"
            stroke="#d97706"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </div>
  );
}
