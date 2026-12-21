import { Calendar, Compass, Map, ShieldCheck } from "lucide-react";
import { WHY_CHOOSE_US } from "@/data/site";
import { FadeUp } from "@/components/MotionPrimitives";

const ICON_MAP = {
  compass: Compass,
  shield: ShieldCheck,
  calendar: Calendar,
  map: Map,
};

export function WhyChooseUsSection() {
  return (
    <section className="border-y border-navy/10 bg-[#faf7f2] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeUp className="max-w-2xl">
          <h2 className="font-heading text-2xl font-bold text-navy sm:text-4xl">
            Built Around Safe, Authentic Nepal Travel
          </h2>
        </FadeUp>

        <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_US.map((item, idx) => {
            const Icon = ICON_MAP[item.iconName];
            return (
              <FadeUp key={item.id} delay={idx * 0.08} className="space-y-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky/15 text-sky">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-heading text-lg font-bold text-navy">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-navy/70">
                  {item.description}
                </p>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
