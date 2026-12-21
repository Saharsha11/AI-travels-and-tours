"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import type { ItineraryDay } from "@/data/packages";

export function ItineraryAccordion({ days }: { days: ItineraryDay[] }) {
  const prefersReduced = useReducedMotion();
  const [openDay, setOpenDay] = useState<number | null>(1);

  return (
    <div className="mt-6 space-y-3">
      {days.map((day) => {
        const isOpen = openDay === day.day;
        return (
          <div
            key={day.day}
            className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-navy/10"
          >
            <button
              type="button"
              onClick={() => setOpenDay(isOpen ? null : day.day)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 p-4 text-left transition-colors hover:bg-slate-50 sm:p-5"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-14 shrink-0 items-center justify-center rounded-xl bg-navy font-heading text-xs font-bold text-white">
                  Day {day.day}
                </div>
                <div className="font-heading text-base font-bold text-navy">
                  {day.title}
                </div>
              </div>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-navy/60 transition-transform duration-300 ${
                  isOpen ? "rotate-180 text-sky" : ""
                }`}
              />
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={prefersReduced ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="border-t border-navy/10 px-5 pb-5 pt-3 text-sm leading-relaxed text-navy/75">
                    {day.description}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
