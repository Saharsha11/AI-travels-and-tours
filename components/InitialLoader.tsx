"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const STORAGE_KEY = "ai_travels_first_visit_done";

export function InitialLoader() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (prefersReduced) return;
    try {
      const alreadyVisited = sessionStorage.getItem(STORAGE_KEY);
      if (!alreadyVisited) {
        sessionStorage.setItem(STORAGE_KEY, "1");
        const showTimer = window.setTimeout(() => setVisible(true), 0);
        const hideTimer = window.setTimeout(() => setVisible(false), 1350);
        return () => {
          window.clearTimeout(showTimer);
          window.clearTimeout(hideTimer);
        };
      }
    } catch {
      // Ignore storage restrictions
    }
  }, [prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="initial-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#064e3b] text-white"
          role="status"
          aria-label="Loading AI Travels and Tours"
        >
          <div className="relative flex h-32 w-32 items-center justify-center">
            <div className="relative h-20 w-20">
              <Image
                src="/images/AI Travel and Tours logo.svg"
                alt="AI Travels and Tours logo"
                width={80}
                height={80}
                className="h-full w-full object-contain"
                priority
              />
            </div>

            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1.6, ease: "linear" }}
              className="absolute inset-0"
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-7 w-7 text-amber-400 drop-shadow-md -mt-1 mx-auto"
                fill="currentColor"
              >
                <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
              </svg>
            </motion.div>
          </div>

          <p className="mt-4 font-heading text-base font-semibold tracking-wide text-white">
            AI Travels <strong className="font-semibold text-emerald-300">&amp;</strong>{" "}
            Tours
          </p>
          <p className="mt-1 text-xs uppercase tracking-widest text-emerald-200/75">
            Discover Nepal
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
