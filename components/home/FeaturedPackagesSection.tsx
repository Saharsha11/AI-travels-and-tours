import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PACKAGES } from "@/data/packages";
import { PackageCard } from "@/components/PackageCard";
import { FadeUp } from "@/components/MotionPrimitives";

export function FeaturedPackagesSection() {
  const featuredPackages = PACKAGES.filter((p) => p.featured).slice(0, 3);

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <FadeUp className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2 className="font-heading text-2xl font-bold text-navy sm:text-4xl">
            Featured Nepal Packages
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-navy/70 sm:text-base">
            Thoughtfully paced trekking, cultural, and overland journeys timed
            for Nepal&apos;s peak spring and autumn seasons.
          </p>
        </div>
        <Link
          href="/packages"
          className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sky active:scale-95"
        >
          View All Packages
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </FadeUp>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        {featuredPackages.map((pkg, index) => (
          <PackageCard key={pkg.slug} pkg={pkg} index={index} />
        ))}
      </div>
    </section>
  );
}
