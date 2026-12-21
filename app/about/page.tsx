import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { AboutSections } from "@/components/about/AboutSections";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about AI Travels and Tours, a Nepal-based travel agency specializing in Himalayan trekking, cultural tours, wildlife safaris, paragliding, rafting, and mountain flights.",
};

export default function AboutPage() {
  return (
    <>
      <PageBanner
        title={`About ${SITE_CONFIG.name}`}
        description="A Nepal-focused travel agency dedicated to crafting safe, memorable, and locally rooted journeys across the Himalayas, historic valleys, and Terai wildlife reserves."
        imageSrc="/images/kathmandu.jpg"
        imageAlt="Boudhanath Stupa in Kathmandu, Nepal"
      />

      <AboutSections />
    </>
  );
}
