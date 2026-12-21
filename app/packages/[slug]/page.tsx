import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Gauge, MapPin } from "lucide-react";
import { FadeUp, ImageReveal } from "@/components/MotionPrimitives";
import { PackageDetailsContent } from "@/components/packages/PackageDetailsContent";
import { PACKAGES } from "@/data/packages";

export function generateStaticParams() {
  return PACKAGES.map((pkg) => ({
    slug: pkg.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pkg = PACKAGES.find((p) => p.slug === slug);
  if (!pkg) {
    return {
      title: "Package Not Found",
    };
  }
  return {
    title: pkg.title,
    description: pkg.summary,
  };
}

export default async function PackageDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pkg = PACKAGES.find((p) => p.slug === slug);

  if (!pkg) {
    notFound();
  }

  return (
    <>
      <section className="relative overflow-hidden bg-[#064e3b] py-12 text-white sm:py-16">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <Image
            src={pkg.image}
            alt={pkg.imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[#064e3b]/80" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/packages"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Packages
          </Link>

          <div className="mt-5 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <FadeUp className="lg:col-span-7">
              <div className="inline-block rounded-full bg-sunset px-3.5 py-1 text-xs font-semibold text-white">
                {pkg.category}
              </div>
              <h1 className="mt-3 font-heading text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
                {pkg.title}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-white/80">
                {pkg.summary}
              </p>

              <div className="mt-6 flex flex-wrap gap-3 text-sm">
                <div className="flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 backdrop-blur-sm">
                  <MapPin className="h-4 w-4 text-sky" />
                  <div>{pkg.destination}</div>
                </div>
                <div className="flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 backdrop-blur-sm">
                  <Clock className="h-4 w-4 text-sky" />
                  <div>{pkg.duration}</div>
                </div>
                <div className="flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 backdrop-blur-sm">
                  <Gauge className="h-4 w-4 text-sunset" />
                  <div>{pkg.difficulty}</div>
                </div>
              </div>
            </FadeUp>

            <ImageReveal className="lg:col-span-5">
              <div className="relative aspect-[16/10] overflow-hidden rounded-3xl shadow-2xl ring-1 ring-white/15">
                <Image
                  src={pkg.image}
                  alt={pkg.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </ImageReveal>
          </div>
        </div>
      </section>

      <PackageDetailsContent pkg={pkg} />
    </>
  );
}
