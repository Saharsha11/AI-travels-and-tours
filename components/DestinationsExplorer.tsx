"use client";

import { useState } from "react";
import { LayoutGroup } from "framer-motion";
import {
  DESTINATIONS,
  DESTINATION_CATEGORIES,
  type DestinationCategory,
} from "@/data/destinations";
import { DestinationCard } from "./DestinationCard";

export function DestinationsExplorer() {
  const [selectedCategory, setSelectedCategory] =
    useState<DestinationCategory>("All");

  const filtered =
    selectedCategory === "All"
      ? DESTINATIONS
      : DESTINATIONS.filter((d) => d.category === selectedCategory);

  return (
    <div>
      <div
        className="flex flex-wrap items-center gap-2"
        role="tablist"
        aria-label="Filter destinations by category"
      >
        {DESTINATION_CATEGORIES.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all active:scale-95 ${
                active
                  ? "bg-navy text-white shadow-md"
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
        {filtered.length === 1 ? "destination" : "destinations"} in Nepal
      </p>

      <LayoutGroup>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((dest, index) => (
            <DestinationCard key={dest.id} destination={dest} index={index} />
          ))}
        </div>
      </LayoutGroup>
    </div>
  );
}
