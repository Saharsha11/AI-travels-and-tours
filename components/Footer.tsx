import Link from "next/link";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { SITE_CONFIG } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <BrandLogo light />
            <p className="text-sm leading-relaxed text-white/75">
              Your local Nepal travel partner for Himalayan treks, UNESCO
              heritage tours, wildlife safaris, and mountain flights.
            </p>
            <p className="inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-gold">
              Peak Seasons: {SITE_CONFIG.bestSeasonsSummary}
            </p>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white/90">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li>
                <Link href="/" className="hover:text-sky transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/destinations"
                  className="hover:text-sky transition-colors"
                >
                  Destinations in Nepal
                </Link>
              </li>
              <li>
                <Link
                  href="/heritage"
                  className="hover:text-sky transition-colors"
                >
                  Heritage of Nepal
                </Link>
              </li>
              <li>
                <Link
                  href="/packages"
                  className="hover:text-sky transition-colors"
                >
                  Tour &amp; Trekking Packages
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-sky transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-sky transition-colors"
                >
                  Contact &amp; Enquiries
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white/90">
              Nepal Experiences
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li>
                <Link
                  href="/packages/everest-base-camp-trek"
                  className="hover:text-sky transition-colors"
                >
                  Everest Base Camp (5,364 m)
                </Link>
              </li>
              <li>
                <Link
                  href="/packages/annapurna-base-camp-sanctuary"
                  className="hover:text-sky transition-colors"
                >
                  Annapurna Base Camp (4,130 m)
                </Link>
              </li>
              <li>
                <Link
                  href="/packages/golden-triangle-nepal-tour"
                  className="hover:text-sky transition-colors"
                >
                  Kathmandu, Pokhara &amp; Chitwan
                </Link>
              </li>
              <li>
                <Link
                  href="/packages/upper-mustang-jeep-expedition"
                  className="hover:text-sky transition-colors"
                >
                  Upper Mustang Overland
                </Link>
              </li>
              <li>
                <Link
                  href="/packages/rara-lake-wilderness-escape"
                  className="hover:text-sky transition-colors"
                >
                  Rara Lake Wilderness
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white/90">
              Contact (Demo Placeholders)
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sunset" />
                <div>{SITE_CONFIG.contact.address}</div>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-sunset" />
                <div>{SITE_CONFIG.contact.phone}</div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-sunset" />
                <div>{SITE_CONFIG.contact.email}</div>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-sunset" />
                <div>{SITE_CONFIG.contact.hours}</div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/60 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights
            reserved.
          </p>
          <p>
            Frontend-only client demo &bull; Placeholder contact &amp; pricing
            details shown.
          </p>
        </div>
      </div>
    </footer>
  );
}
