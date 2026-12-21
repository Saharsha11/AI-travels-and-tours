import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import type { TourPackage } from "@/data/packages";
import { SITE_CONFIG } from "@/data/site";
import { FadeUp } from "@/components/MotionPrimitives";
import { ItineraryAccordion } from "@/components/ItineraryAccordion";

export function PackageDetailsContent({ pkg }: { pkg: TourPackage }) {
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    `Hello AI Travels and Tours! I am interested in the "${pkg.title}" package.`
  )}`;

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left Column */}
        <div className="space-y-10 lg:col-span-8">
          <FadeUp className="rounded-3xl bg-slate-50 p-6 ring-1 ring-navy/10 sm:p-8">
            <h2 className="font-heading text-xl font-bold text-navy">
              Trip Highlights
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {pkg.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-navy/85"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky" />
                  <div>{item}</div>
                </li>
              ))}
            </ul>
          </FadeUp>

          <div>
            <FadeUp>
              <h2 className="font-heading text-2xl font-bold text-navy">
                Day-by-Day Itinerary
              </h2>
            </FadeUp>
            <ItineraryAccordion days={pkg.itinerary} />
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <FadeUp className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-navy/10">
              <h2 className="font-heading text-lg font-bold text-navy">
                What&apos;s Included
              </h2>
              <ul className="mt-4 space-y-2.5">
                {pkg.inclusions.map((inc) => (
                  <li
                    key={inc}
                    className="flex items-start gap-2.5 text-sm text-navy/80"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <div>{inc}</div>
                  </li>
                ))}
              </ul>
            </FadeUp>

            <FadeUp
              delay={0.08}
              className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-navy/10"
            >
              <h2 className="font-heading text-lg font-bold text-navy">
                What&apos;s Excluded
              </h2>
              <ul className="mt-4 space-y-2.5">
                {pkg.exclusions.map((exc) => (
                  <li
                    key={exc}
                    className="flex items-start gap-2.5 text-sm text-navy/80"
                  >
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-sunset" />
                    <div>{exc}</div>
                  </li>
                ))}
              </ul>
            </FadeUp>
          </div>
        </div>

        {/* Right Column: Sticky Enquiry Card */}
        <aside className="lg:col-span-4">
          <FadeUp
            direction="scale"
            className="sticky top-24 rounded-3xl bg-white p-6 shadow-xl ring-1 ring-navy/10"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-sky">
              Indicative Price
            </p>
            <p className="mt-1 font-heading text-2xl font-bold text-navy">
              {pkg.priceLabel}
            </p>
            <p className="mt-1 text-xs text-navy/60">
              Per person &bull; Final quote depends on group size &amp; season
            </p>

            <div className="mt-6 space-y-3 border-y border-navy/10 py-4 text-sm">
              <div className="flex items-center justify-between">
                <div className="text-navy/65">Duration</div>
                <div className="font-semibold text-navy">{pkg.duration}</div>
              </div>
              <div className="flex items-center justify-between">
                <div className="text-navy/65">Difficulty</div>
                <div className="font-semibold text-navy">{pkg.difficulty}</div>
              </div>
              <div className="flex items-start justify-between gap-3">
                <div className="inline-flex items-center gap-1 text-navy/65">
                  <Calendar className="h-4 w-4 text-sky" />
                  Best Season
                </div>
                <div className="text-right font-semibold text-navy">
                  {pkg.bestSeason}
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <Link
                href="/contact"
                className="group flex w-full items-center justify-center gap-2 rounded-full bg-sunset py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-sunset/90 active:scale-95"
              >
                Enquire About This Trip
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full rounded-full border border-navy/20 py-3 text-center text-sm font-semibold text-navy transition-colors hover:border-sky hover:text-sky active:scale-95"
              >
                Chat on WhatsApp (Placeholder)
              </a>
            </div>
          </FadeUp>
        </aside>
      </div>
    </section>
  );
}
