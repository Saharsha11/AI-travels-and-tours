import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeUp } from "@/components/MotionPrimitives";

export function CtaSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
      <FadeUp
        direction="scale"
        className="relative overflow-hidden rounded-3xl bg-navy px-6 py-12 text-white shadow-2xl sm:px-12 sm:py-16"
      >
        <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="font-heading text-2xl font-bold sm:text-4xl">
              Ready to Plan Your Nepal Adventure?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
              Tell us your preferred dates, group size, and whether you want
              trekking, paragliding, rafting, jungle safari, or a scenic
              mountain flight.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-sunset px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-sunset/90 active:scale-95"
            >
              Send an Enquiry
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/packages"
              className="rounded-full bg-white/15 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/25 active:scale-95"
            >
              Browse Packages
            </Link>
          </div>
        </div>
      </FadeUp>
    </section>
  );
}
