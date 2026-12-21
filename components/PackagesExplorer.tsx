"use client";

import { useState } from "react";
import { LayoutGroup } from "framer-motion";
import { PACKAGES } from "@/data/packages";
import { PackageCard } from "./PackageCard";

const CATEGORIES = ["All", "Trekking", "Culture", "Wildlife", "Adventure"] as const;

export function PackagesExplorer() {
  const [category, setCategory] =
    useState<(typeof CATEGORIES)[number]>("All");

  const filtered =
    category === "All"
      ? PACKAGES
      : PACKAGES.filter((pkg) => pkg.category === category);

  return (
    <div>
      <div
        className="flex flex-wrap items-center gap-2"
        role="tablist"
        aria-label="Filter packages by category"
      >
        {CATEGORIES.map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setCategory(cat)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all active:scale-95 ${
                active
                  ? "bg-sunset text-white shadow-md"
                  : "bg-slate-100 text-navy/75 hover:bg-sky/10 hover:text-sky"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <p className="mt-5 text-sm text-navy/60">
        Showing <strong className="font-semibold text-navy">{filtered.length}</strong>{" "}
        {filtered.length === 1 ? "package" : "packages"} &bull; Prices shown are
        indicative placeholders.
      </p>

      <LayoutGroup>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((pkg, index) => (
            <PackageCard key={pkg.slug} pkg={pkg} index={index} />
          ))}
        </div>
      </LayoutGroup>
    </div>
  );
}
