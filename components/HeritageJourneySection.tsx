"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, MapPin } from "lucide-react";
import { HERITAGE_SITES } from "@/data/heritage";
import { PrayerFlagsAccent } from "./HeritageArt";

gsap.registerPlugin(ScrollTrigger);

export function HeritageJourneySection() {
  const wrapperRef = useRef<HTMLElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !wrapperRef.current || !trackRef.current || !viewportRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const track = trackRef.current;
      const wrapper = wrapperRef.current;
      const viewport = viewportRef.current;
      if (!track || !wrapper || !viewport) return;

      const getScrollAmount = () =>
        Math.max(0, track.scrollWidth - viewport.clientWidth + 48);

      gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: "none",
        scrollTrigger: {
          trigger: wrapper,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={wrapperRef}
      className="relative bg-gradient-to-b from-[#faf7f2] to-white py-16 lg:h-[260vh] lg:py-0"
    >
      <div className="lg:sticky lg:top-16 lg:flex lg:h-[calc(100vh-4rem)] lg:flex-col lg:justify-center lg:overflow-hidden">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <PrayerFlagsAccent className="mb-3" />
              <h2 className="font-heading text-2xl font-bold text-navy sm:text-4xl">
                Sacred &amp; Historic Heritage of Nepal
              </h2>
            </div>
            <Link
              href="/heritage"
              className="group inline-flex items-center gap-2 rounded-full border border-brick/25 bg-white px-5 py-2.5 text-sm font-semibold text-brick transition-all hover:bg-brick hover:text-white active:scale-[0.98]"
            >
              Explore All 10 Sites
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Horizontal track on desktop (driven by sticky scroll), vertical grid on mobile */}
        <div
          ref={viewportRef}
          className="mt-8 w-full overflow-hidden px-4 sm:px-6 lg:px-8"
        >
          <div
            ref={trackRef}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:flex lg:w-max lg:flex-row lg:gap-6"
          >
            {HERITAGE_SITES.map((site, index) => (
              <article
                key={site.id}
                className="flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-gold/25 lg:w-[340px] lg:shrink-0"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={site.image}
                    alt={site.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 340px"
                    className="object-cover"
                  />
                  <div className="absolute left-3 top-3 rounded-full bg-navy/85 px-3 py-1 text-xs font-semibold text-gold backdrop-blur-sm">
                    {index < 9 ? `0${index + 1}` : index + 1} &bull;{" "}
                    {site.eraOrStatus}
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-brick">
                    <MapPin className="h-3.5 w-3.5" />
                    <div>{site.location}</div>
                  </div>
                  <h3 className="mt-1 font-heading text-lg font-bold text-navy">
                    {site.name}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-navy/75">
                    {site.shortDescription}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
