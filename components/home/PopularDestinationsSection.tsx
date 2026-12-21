import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DESTINATIONS } from "@/data/destinations";
import { DestinationCard } from "@/components/DestinationCard";
import { FadeUp } from "@/components/MotionPrimitives";
import { PrayerFlagsAccent } from "@/components/HeritageArt";

export function PopularDestinationsSection() {
  const popularDestinations = DESTINATIONS.filter((d) => d.featured).slice(
    0,
    3
  );

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <FadeUp className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <PrayerFlagsAccent className="mb-3" />
          <h2 className="font-heading text-2xl font-bold text-navy sm:text-4xl">
            Popular Destinations
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-navy/70 sm:text-base">
            Discover UNESCO heritage valleys, Himalayan base camps, jungle
            reserves, and high-altitude desert kingdoms.
          </p>
        </div>
        <Link
          href="/destinations"
          className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-navy/15 px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-sky hover:text-sky active:scale-95"
        >
          All 8 Destinations
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </FadeUp>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        {popularDestinations.map((dest, index) => (
          <DestinationCard key={dest.id} destination={dest} index={index} />
        ))}
      </div>
    </section>
  );
}
