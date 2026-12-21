import Image from "next/image";
import Link from "next/link";
import { Calendar, Compass, Mountain, ShieldCheck } from "lucide-react";
import { FadeUp } from "@/components/MotionPrimitives";
import { SITE_CONFIG } from "@/data/site";

export function AboutSections() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <FadeUp className="space-y-5 lg:col-span-6">
          <h2 className="font-heading text-2xl font-bold text-navy sm:text-4xl">
            Authentic Journeys Across Nepal&apos;s Diverse Landscapes
          </h2>
          <p className="text-sm leading-relaxed text-navy/75 sm:text-base">
            Nepal packs extraordinary contrast into a single country: from the
            subtropical grasslands of Chitwan National Park and the tranquil
            monasteries of Lumbini to the lakeside adventure hub of Pokhara
            and high-altitude trails toward Everest Base Camp (5,364 m) and
            Annapurna Base Camp (4,130 m).
          </p>
          <p className="text-sm leading-relaxed text-navy/75 sm:text-base">
            At AI Travels and Tours, we design itineraries around realistic
            pacing, acclimatization, and local hospitality—connecting travelers
            with licensed guides, trusted teahouses, and seamless overland or
            domestic flight logistics.
          </p>

          <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
            <div className="rounded-2xl bg-slate-50 p-5 ring-1 ring-navy/10">
              <Calendar className="h-5 w-5 text-sky" />
              <h3 className="mt-2 font-heading text-sm font-bold text-navy">
                Peak Nepal Seasons
              </h3>
              <p className="mt-1 text-xs text-navy/70">
                {SITE_CONFIG.bestSeasonsSummary} offer clear mountain skies and
                ideal trail temperatures.
              </p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-5 ring-1 ring-navy/10">
              <ShieldCheck className="h-5 w-5 text-sunset" />
              <h3 className="mt-2 font-heading text-sm font-bold text-navy">
                Safety &amp; Transparency
              </h3>
              <p className="mt-1 text-xs text-navy/70">
                Clear pre-departure guidance, permit handling, and flexible
                itinerary support.
              </p>
            </div>
          </div>
        </FadeUp>

        <FadeUp direction="scale" delay={0.1} className="lg:col-span-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-lg">
              <Image
                src="/images/pokhara.jpg"
                alt="Phewa Lake and Annapurna peaks in Pokhara, Nepal"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="relative mt-8 aspect-[4/5] overflow-hidden rounded-3xl shadow-lg">
              <Image
                src="/images/upper-mustang.jpg"
                alt="Upper Mustang canyon and traditional Tibetan-style village"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
          </div>
        </FadeUp>
      </div>

      {/* Core Activities */}
      <FadeUp className="mt-20 rounded-3xl bg-slate-50 p-8 ring-1 ring-navy/10 sm:p-12">
        <div className="max-w-2xl">
          <h2 className="font-heading text-2xl font-bold text-navy sm:text-3xl">
            Five Signature Ways to Experience Nepal
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {SITE_CONFIG.activities.map((activity, idx) => (
            <FadeUp
              key={activity}
              delay={idx * 0.06}
              className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-navy/10 transition-all hover:-translate-y-1 hover:shadow-md"
            >
              <Compass className="h-5 w-5 text-sunset" />
              <h3 className="mt-3 font-heading text-base font-bold text-navy">
                {activity}
              </h3>
            </FadeUp>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-navy/10 pt-6">
          <p className="flex items-center gap-2 text-sm text-navy/70">
            <Mountain className="h-4 w-4 text-sky" />
            Ready to build a custom route for your dates?
          </p>
          <Link
            href="/contact"
            className="rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-sky"
          >
            Contact Our Team
          </Link>
        </div>
      </FadeUp>
    </section>
  );
}
