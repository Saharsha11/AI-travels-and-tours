import { STATS } from "@/data/site";
import { AnimatedCounter, FadeUp } from "@/components/MotionPrimitives";

export function StatsSection() {
  return (
    <section className="bg-navy py-16 text-white sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {STATS.map((stat, idx) => (
            <FadeUp key={stat.id} delay={idx * 0.07} className="text-center">
              <div className="font-heading text-3xl font-extrabold text-gold sm:text-5xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="mt-2 font-heading text-sm font-semibold text-white sm:text-base">
                {stat.label}
              </p>
              <p className="mt-0.5 text-xs text-white/65">{stat.note}</p>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
