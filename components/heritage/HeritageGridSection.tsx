import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { HERITAGE_SITES } from "@/data/heritage";
import { FadeUp, ImageReveal } from "@/components/MotionPrimitives";
import { HeritageDivider } from "@/components/HeritageArt";

export function HeritageGridSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {HERITAGE_SITES.map((site, idx) => (
          <FadeUp key={site.id} delay={Math.min(idx * 0.05, 0.25)}>
            <article className="flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-gold/25 transition-shadow hover:shadow-xl">
              <ImageReveal className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                <Image
                  src={site.image}
                  alt={site.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover"
                />
              </ImageReveal>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-brick">
                    <MapPin className="h-3.5 w-3.5" />
                    <div>{site.location}</div>
                  </div>
                  <div className="rounded-full bg-gold/15 px-2.5 py-0.5 text-[11px] font-semibold text-brick">
                    {site.eraOrStatus}
                  </div>
                </div>

                <h2 className="mt-2 font-heading text-xl font-bold text-navy">
                  {site.name}
                </h2>

                <p className="mt-1 text-xs font-medium text-navy/60">
                  {site.architectureStyle}
                </p>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-navy/75">
                  {site.shortDescription}
                </p>
              </div>
            </article>
          </FadeUp>
        ))}
      </div>

      <HeritageDivider />

      <FadeUp className="mt-8 flex flex-col items-center justify-between gap-6 rounded-3xl bg-navy p-8 text-white sm:flex-row sm:p-10">
        <div>
          <h2 className="font-heading text-2xl font-bold">
            Experience Nepal&apos;s Sacred Circuits in Person
          </h2>
          <p className="mt-2 text-sm text-white/75">
            Combine Kathmandu Valley UNESCO sites with Lumbini, Janakpur, or
            Muktinath on a custom cultural tour.
          </p>
        </div>
        <Link
          href="/contact"
          className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-sunset px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-sunset/90 active:scale-95"
        >
          Plan Cultural Tour
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </FadeUp>
    </section>
  );
}
