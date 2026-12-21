"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export function PageTransitionPlane() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const isFirstRender = useRef(true);
  const [sweeping, setSweeping] = useState(false);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (prefersReduced) return;

    const startTimer = window.setTimeout(() => setSweeping(true), 0);
    const endTimer = window.setTimeout(() => setSweeping(false), 750);
    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(endTimer);
    };
  }, [pathname, prefersReduced]);

  return (
    <AnimatePresence>
      {sweeping && (
        <motion.div
          key={`sweep-${pathname}`}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="pointer-events-none fixed inset-x-0 top-16 z-50 h-20 overflow-hidden"
          aria-hidden="true"
        >
          <motion.div
            initial={{ scaleX: 0, opacity: 0.7 }}
            animate={{ scaleX: 1, opacity: 0 }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
            style={{ transformOrigin: "left center" }}
            className="mt-8 h-0.5 w-full bg-gradient-to-r from-transparent via-[#16a34a] to-[#d97706]"
          />
          <motion.div
            initial={{ x: "-8vw", y: 10 }}
            animate={{ x: "108vw", y: -4 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-2 left-0"
          >
            <svg
              viewBox="0 0 56 44"
              className="h-10 w-12 drop-shadow-md"
              fill="none"
            >
              <path
                d="M52 22 C52 19 42 18 28 18 L10 19 L4 22 L10 25 L28 26 C42 26 52 25 52 22 Z"
                fill="#FFFFFF"
                stroke="#064e3b"
                strokeWidth="1.4"
              />
              <path d="M44 20.3 Q47.5 22 44 23.7 L41 23.2 L41 20.8 Z" fill="#064e3b" />
              <path
                d="M31 18.5 L18 3 L12 3 L21 18.5 Z M31 25.5 L18 41 L12 41 L21 25.5 Z"
                fill="#16a34a"
                stroke="#064e3b"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              <rect x="22" y="10.5" width="7" height="3.2" rx="1.4" fill="#064e3b" />
              <rect x="22" y="30.3" width="7" height="3.2" rx="1.4" fill="#064e3b" />
              <path
                d="M12 19.5 L7 12 L4 12 L8 19.5 Z M12 24.5 L7 32 L4 32 L8 24.5 Z"
                fill="#d97706"
                stroke="#064e3b"
                strokeWidth="1.1"
              />
            </svg>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
