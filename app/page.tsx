import type { Metadata } from "next";
import { HeroSection } from "@/components/HeroSection";
import { ScrollFlightPath } from "@/components/ScrollFlightPath";
import { PopularDestinationsSection } from "@/components/home/PopularDestinationsSection";
import { HeritageJourneySection } from "@/components/HeritageJourneySection";
import { NepalInteractiveMap } from "@/components/NepalInteractiveMap";
import { ScenicRoadSection } from "@/components/ScenicRoadSection";
import { FeaturedPackagesSection } from "@/components/home/FeaturedPackagesSection";
import { WhyChooseUsSection } from "@/components/home/WhyChooseUsSection";
import { StatsSection } from "@/components/home/StatsSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { CtaSection } from "@/components/home/CtaSection";
import { HeritageDivider, TempleLineDraw } from "@/components/HeritageArt";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: `${SITE_CONFIG.name} | Nepal Tours, Trekking & Heritage`,
  description: SITE_CONFIG.description,
};

export default function HomePage() {
  return (
    <>
      <ScrollFlightPath />
      <HeroSection />
      <PopularDestinationsSection />
      <HeritageDivider />
      <HeritageJourneySection />
      <section className="bg-white py-6">
        <TempleLineDraw />
      </section>
      <NepalInteractiveMap />
      <ScenicRoadSection />
      <FeaturedPackagesSection />
      <WhyChooseUsSection />
      <StatsSection />
      <TestimonialsSection />
      <CtaSection />
    </>
  );
}
