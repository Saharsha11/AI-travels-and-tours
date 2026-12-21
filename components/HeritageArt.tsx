"use client";

import { motion, useReducedMotion } from "framer-motion";

export function PrayerFlagsAccent({ className = "" }: { className?: string }) {
  const colors = ["#16a34a", "#F8FAFC", "#d97706", "#059669", "#eab308"];
  return (
    <div
      className={`flex items-center gap-1.5 ${className}`}
      aria-hidden="true"
    >
      {colors.map((c) => (
        <div
          key={c}
          style={{ backgroundColor: c }}
          className="h-1.5 w-5 rounded-full opacity-90 shadow-xs"
        />
      ))}
    </div>
  );
}

export function NewariWindowBorder({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 16"
      className={`h-4 w-48 text-gold ${className}`}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M0 8 H80 M160 8 H240"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeOpacity="0.45"
      />
      <rect
        x="96"
        y="2"
        width="48"
        height="12"
        rx="2"
        fill="#16a34a"
        fillOpacity="0.2"
        stroke="#16a34a"
        strokeWidth="1.3"
      />
      <path
        d="M104 8 L112 3 L120 8 L112 13 Z M120 8 L128 3 L136 8 L128 13 Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function HeritageDivider() {
  return (
    <div
      className="mx-auto flex max-w-7xl items-center justify-center px-4 py-4"
      aria-hidden="true"
    >
      <div className="h-px flex-1 bg-navy/15" />
      <svg
        viewBox="0 0 200 48"
        className="mx-4 h-12 w-48 text-navy/75"
        fill="currentColor"
      >
        {/* Dharahara Tower Shadow Silhouette */}
        <g transform="translate(18, 0)" fill="#064e3b" opacity="0.85">
          <rect x="8" y="38" width="20" height="5" />
          <polygon points="12,38 24,38 22,16 14,16" />
          <rect x="11" y="14" width="14" height="3" />
          <path d="M14 14 C14 9 22 9 22 14 Z" />
          <polygon points="18,4 16.5,10 19.5,10" />
        </g>
        {/* Pagoda Temple Shadow Silhouette */}
        <g transform="translate(72, 0)" fill="#15803d" opacity="0.85">
          <rect x="6" y="38" width="44" height="5" />
          <polygon points="4,38 52,38 44,30 12,30" />
          <polygon points="10,30 46,30 38,22 18,22" />
          <polygon points="16,22 40,22 28,11" />
        </g>
        {/* Swayambhunath Stupa Shadow Silhouette */}
        <g transform="translate(136, 0)" fill="#064e3b" opacity="0.85">
          <rect x="4" y="38" width="40" height="5" />
          <path d="M8 38 C8 20 40 20 40 38 Z" />
          <rect x="19" y="16" width="10" height="7" />
          <polygon points="24,5 19,16 29,16" />
        </g>
      </svg>
      <div className="h-px flex-1 bg-navy/15" />
    </div>
  );
}

export function TempleLineDraw() {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto flex max-w-5xl items-center justify-center px-4 py-6"
      aria-hidden="true"
    >
      <svg viewBox="0 0 680 135" className="h-32 w-full max-w-3xl">
        <defs>
          <filter id="heritageShadowSoft" x="-10%" y="-10%" width="120%" height="130%">
            <feDropShadow dx="0" dy="6" stdDeviation="5" floodColor="#064e3b" floodOpacity="0.18" />
          </filter>
        </defs>

        {/* Dharahara Tower Shadow Infrastructure */}
        <g filter="url(#heritageShadowSoft)" fill="#064e3b" opacity="0.88">
          <rect x="64" y="116" width="76" height="10" rx="1" />
          <rect x="76" y="104" width="52" height="12" />
          <polygon points="86,104 118,104 112,32 92,32" />
          <rect x="84" y="26" width="36" height="7" rx="1" />
          <rect x="93" y="16" width="18" height="10" />
          <path d="M91 16 C91 7 113 7 113 16 Z" fill="#15803d" />
          <polygon points="102,1 99,9 105,9" fill="#d97706" />
        </g>

        {/* 3-Tiered Pagoda Temple Shadow Infrastructure */}
        <g filter="url(#heritageShadowSoft)" fill="#15803d" opacity="0.88" transform="translate(220, 12)">
          <rect x="34" y="104" width="132" height="10" rx="1" />
          <rect x="46" y="92" width="108" height="12" />
          <polygon points="36,92 164,92 144,74 56,74" />
          <rect x="58" y="62" width="84" height="12" />
          <polygon points="48,62 152,62 134,46 66,46" />
          <rect x="70" y="36" width="60" height="10" />
          <polygon points="60,36 140,36 120,20 80,20" />
          <polygon points="100,6 94,20 106,20" fill="#d97706" />
        </g>

        {/* Swayambhunath Stupa Shadow Infrastructure */}
        <g filter="url(#heritageShadowSoft)" fill="#065f46" opacity="0.88" transform="translate(220, 12)">
          <rect x="242" y="104" width="156" height="10" rx="1" />
          <rect x="256" y="92" width="128" height="12" />
          <path d="M266 92 C266 44 374 44 374 92 Z" />
          <rect x="302" y="44" width="36" height="16" />
          <polygon points="320,14 304,44 336,44" fill="#d97706" />
          <rect x="317" y="6" width="6" height="9" fill="#064e3b" />
        </g>
      </svg>
    </motion.div>
  );
}

export function FooterSkylineSVG() {
  return (
    <div className="w-full overflow-hidden bg-navy" aria-hidden="true">
      <svg
        viewBox="0 0 1200 72"
        preserveAspectRatio="none"
        className="h-14 w-full text-[#022c22] sm:h-20"
        fill="currentColor"
      >
        <path d="M0 72 L0 56 L110 56 L140 34 L170 56 L220 56 L220 42 L290 42 L290 56 L360 56 C360 28 420 28 420 56 L470 56 L500 22 L530 56 L620 56 L620 38 L710 38 L710 56 L735 32 L760 56 L860 56 L895 26 L930 56 L1020 56 C1020 32 1075 32 1075 56 L1130 56 L1160 36 L1190 56 L1200 56 L1200 72 Z" />
      </svg>
    </div>
  );
}
