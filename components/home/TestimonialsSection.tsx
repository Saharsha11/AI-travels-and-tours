import { Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data/site";
import { FadeUp } from "@/components/MotionPrimitives";

export function TestimonialsSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <FadeUp className="max-w-2xl">
        <h2 className="font-heading text-2xl font-bold text-navy sm:text-4xl">
          What Travelers Say
        </h2>
      </FadeUp>

      <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
        {TESTIMONIALS.map((t, idx) => (
          <FadeUp
            key={t.id}
            delay={idx * 0.08}
            className="flex flex-col justify-between border-l-2 border-sky/50 pl-5"
          >
            <div>
              <Quote className="h-6 w-6 text-sky/40" />
              <p className="mt-3 text-sm leading-relaxed text-navy/80">
                &ldquo;{t.quote}&rdquo;
              </p>
            </div>
            <div className="mt-5">
              <p className="font-heading text-sm font-bold text-navy">
                {t.name}
              </p>
              <p className="text-xs text-navy/60">
                {t.origin} &bull; {t.trip}
              </p>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}
