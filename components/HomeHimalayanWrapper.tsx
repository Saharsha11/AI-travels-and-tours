"use client";

import dynamic from "next/dynamic";

const HimalayanScene3D = dynamic(
  () => import("./HimalayanScene3D").then((mod) => mod.HimalayanScene3D),
  {
    ssr: false,
    loading: () => (
      <section className="bg-navy py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="h-64 w-full rounded-3xl bg-[#061428] sm:h-80" />
        </div>
      </section>
    ),
  }
);

export function HomeHimalayanWrapper() {
  return <HimalayanScene3D />;
}
