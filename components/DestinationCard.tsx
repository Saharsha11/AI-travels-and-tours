"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Calendar, Heart, MapPin, Mountain } from "lucide-react";
import type { Destination } from "@/data/destinations";
import { TiltCard } from "./TiltCard";

interface DestinationCardProps {
  destination: Destination;
  index?: number;
}

export function DestinationCard({
  destination,
  index = 0,
}: DestinationCardProps) {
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
        <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-navy/10 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl">
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
            <Image
              src={destination.image}
              alt={destination.imageAlt}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />

            <div className="absolute left-3.5 top-3.5 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-navy shadow-sm">
              {destination.category}
            </div>

            <div className="absolute right-3.5 top-3.5 flex items-center gap-2">
              <div className="inline-flex items-center gap-1 rounded-full bg-navy/85 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                <Mountain className="h-3.5 w-3.5 text-emerald-300" />
                {destination.elevation}
              </div>

              <motion.button
                type="button"
                onClick={() => setSaved((s) => !s)}
                whileTap={prefersReduced ? undefined : { scale: 1.35 }}
                aria-label={saved ? "Remove from saved trips" : "Save trip"}
                className={`flex h-8 w-8 items-center justify-center rounded-full shadow-sm transition-colors ${
                  saved
                    ? "bg-red-500 text-white"
                    : "bg-white/95 text-navy/70 hover:text-red-500"
                }`}
              >
                <Heart className={`h-4 w-4 ${saved ? "fill-current" : ""}`} />
              </motion.button>
            </div>
          </div>

          <div className="flex flex-1 flex-col justify-between p-5">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-sky">
                <MapPin className="h-3.5 w-3.5" />
                <div>{destination.region}</div>
              </div>
              <h3 className="mt-1 font-heading text-xl font-bold leading-snug text-navy transition-colors group-hover:text-sky">
                {destination.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-navy/75">
                {destination.shortDescription}
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-navy/10 pt-3.5 text-xs text-navy/65">
              <div className="inline-flex items-center gap-1.5 font-medium">
                <Calendar className="h-3.5 w-3.5 text-sky" />
                Mar–May &amp; Sep–Nov
              </div>
              <Link
                href="/packages"
                className="group/link inline-flex items-center gap-1 font-semibold text-sky hover:text-navy transition-colors"
              >
                View Packages
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-1" />
              </Link>
            </div>
          </div>
        </article>
      </TiltCard>
    </motion.div>
  );
}
