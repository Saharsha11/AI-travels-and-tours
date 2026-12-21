import type { Metadata } from "next";
import { DestinationsExplorer } from "@/components/DestinationsExplorer";
import { PageBanner } from "@/components/PageBanner";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Destinations in Nepal",
  description:
    "Explore Kathmandu Valley, Pokhara, Everest Base Camp (5,364 m), Annapurna Base Camp (4,130 m), Chitwan National Park, Lumbini, Upper Mustang, and Rara Lake.",
};

export default function DestinationsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Explore Nepal"
        title="Iconic Nepal Destinations"
        description={`Filter by Trekking, Culture, Wildlife, or Adventure. Peak seasons for most regions are ${SITE_CONFIG.bestSeasonsSummary}.`}
        imageSrc="/images/pokhara.jpg"
        imageAlt="Phewa Lake and Annapurna peaks in Pokhara, Nepal"
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <DestinationsExplorer />
      </section>
    </>
  );
}
