import Image from "next/image";
import { FadeUp } from "./MotionPrimitives";

interface PageBannerProps {
  eyebrow?: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  eyebrowClassName?: string;
  children?: React.ReactNode;
}

export function PageBanner({
  title,
  description,
  imageSrc,
  imageAlt,
  children,
}: PageBannerProps) {
  return (
    <section className="relative overflow-hidden bg-[#064e3b] py-16 text-white sm:py-20">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#064e3b]/75" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeUp>
          <h1 className="font-heading text-3xl font-extrabold sm:text-5xl">
            {title}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-emerald-50/90 sm:text-base">
            {description}
          </p>
          {children}
        </FadeUp>
      </div>
    </section>
  );
}
