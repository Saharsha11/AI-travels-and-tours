import type { Metadata } from "next";
import { PackagesExplorer } from "@/components/PackagesExplorer";
import { PageBanner } from "@/components/PageBanner";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Nepal Tour & Trekking Packages",
  description:
    "Browse curated Nepal trekking, cultural, wildlife, and adventure packages with duration, difficulty, best season, and day-by-day itineraries.",
};

export default function PackagesPage() {
  return (
    <>
      <PageBanner
        eyebrow="Curated Journeys"
        title="Nepal Tour & Trekking Packages"
        description={`Every itinerary can be customized around your travel dates. Best seasons: ${SITE_CONFIG.bestSeasonsSummary}.`}
        imageSrc="/images/annapurna-base-camp.jpg"
        imageAlt="Annapurna Base Camp amphitheater in Nepal"
        eyebrowClassName="text-amber-300"
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <PackagesExplorer />
      </section>
    </>
  );
}
