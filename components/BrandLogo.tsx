import Image from "next/image";
import Link from "next/link";

interface BrandLogoProps {
  light?: boolean;
  showText?: boolean;
}

export function BrandLogo({
  light = false,
  showText = true,
}: BrandLogoProps) {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-sky rounded-lg"
      aria-label="AI Travels and Tours Home"
    >
      <div
        className={`relative flex shrink-0 items-center justify-center transition-transform group-hover:scale-105 ${
          light ? "h-16 w-16" : "h-14 w-14 sm:h-16 sm:w-16"
        }`}
      >
        <Image
          src="/images/AI Travel and Tours logo.svg"
          alt="AI Travels and Tours logo"
          width={64}
          height={64}
          className="h-full w-full object-contain"
          priority
        />
      </div>

      {showText && (
        <div className="flex flex-col leading-tight">
          <div
            className={`font-heading text-base sm:text-lg font-bold tracking-tight ${
              light ? "text-white" : "text-navy"
            }`}
          >
            AI Travels <strong className="font-bold text-sky">&amp;</strong> Tours
          </div>
          <div
            className={`text-[10px] font-semibold tracking-[0.2em] uppercase ${
              light ? "text-emerald-200" : "text-navy/60"
            }`}
          >
            Nepal
          </div>
        </div>
      )}
    </Link>
  );
}
