import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import {
  NewariWindowBorder,
  PrayerFlagsAccent,
  TempleLineDraw,
} from "@/components/HeritageArt";
import { HeritageGridSection } from "@/components/heritage/HeritageGridSection";

export const metadata: Metadata = {
  title: "Heritage of Nepal",
  description:
    "Explore Nepal's sacred temples, stupas, and historic Durbar Squares: Kathmandu, Patan, Bhaktapur, Swayambhunath, Boudhanath, Pashupatinath, Changu Narayan, Lumbini, Janaki Mandir, and Muktinath.",
};

export default function HeritagePage() {
  return (
    <>
      <PageBanner
        title="Heritage of Nepal"
        description="Ten centuries-old Durbar Squares, sacred stupas, and pilgrimage temples spanning Kathmandu Valley, Janakpur, Lumbini, and the high Mustang Himalayas."
        imageSrc="/images/heritage/swayambhunath.jpg"
        imageAlt="Swayambhunath Stupa overlooking Kathmandu Valley, Nepal"
      >
        <PrayerFlagsAccent className="mt-4" />
        <NewariWindowBorder className="mt-4" />
      </PageBanner>

      <section className="bg-[#faf7f2] py-6">
        <TempleLineDraw />
      </section>

      <HeritageGridSection />
    </>
  );
}
