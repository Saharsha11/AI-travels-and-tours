"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Clock, Gauge, Heart } from "lucide-react";
import type { TourPackage } from "@/data/packages";
import { TiltCard } from "./TiltCard";

interface PackageCardProps {
  pkg: TourPackage;
  index?: number;
}

export function PackageCard({ pkg, index = 0 }: PackageCardProps) {
  const prefersReduced = useReducedMotion();
  const [saved, setSaved] = useState(false);

  return (
    <motion.div
      layout
      initial={prefersReduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.05, 0.25),
        layout: { duration: 0.3 },
      }}
    >
      <TiltCard className="h-full">
        <article className="group flex h-full flex-col overflow-hidden rounded-2xl border-t-4 border-sky bg-white shadow-sm ring-1 ring-navy/10 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl">
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
            <Image
              src={pkg.image}
              alt={pkg.imageAlt}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <motion.button
              type="button"
              onClick={() => setSaved((s) => !s)}
              whileTap={prefersReduced ? undefined : { scale: 1.35 }}
              aria-label={saved ? "Remove from saved packages" : "Save package"}
              className={`absolute right-3.5 top-3.5 flex h-8 w-8 items-center justify-center rounded-full shadow-sm transition-colors ${
                saved
                  ? "bg-red-500 text-white"
                  : "bg-white/95 text-navy/70 hover:text-red-500"
              }`}
            >
              <Heart className={`h-4 w-4 ${saved ? "fill-current" : ""}`} />
            </motion.button>
          </div>

          <div className="flex flex-1 flex-col p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-navy/65">
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center gap-1 text-sky">
                  <Clock className="h-3.5 w-3.5" />
                  {pkg.duration}
                </div>
                <div>&bull;</div>
                <div className="inline-flex items-center gap-1 text-sunset">
                  <Gauge className="h-3.5 w-3.5" />
                  {pkg.difficulty}
                </div>
              </div>
              <div className="rounded-full bg-sunset/10 px-2.5 py-0.5 text-[11px] font-semibold text-sunset">
                {pkg.category}
              </div>
            </div>

            <h3 className="mt-2 font-heading text-lg font-bold text-navy group-hover:text-sky transition-colors">
              {pkg.title}
            </h3>

            <p className="mt-2 flex-1 text-sm leading-relaxed text-navy/75">
              {pkg.summary}
            </p>

            <div className="mt-5 flex items-center justify-between border-t border-navy/10 pt-4">
              <div>
                <div className="text-[11px] uppercase tracking-wider text-navy/50">
                  Indicative Price
                </div>
                <div className="font-heading text-sm font-bold text-navy">
                  {pkg.priceLabel}
                </div>
              </div>
              <Link
                href={`/packages/${pkg.slug}`}
                className="group/btn inline-flex items-center gap-1.5 rounded-full bg-navy px-4 py-2 text-xs font-semibold text-white transition-all hover:bg-sky active:scale-95"
              >
                View Details
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-1" />
              </Link>
            </div>
          </div>
        </article>
      </TiltCard>
    </motion.div>
  );
}
