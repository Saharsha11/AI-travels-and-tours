import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { FadeUp } from "@/components/MotionPrimitives";
import { PageBanner } from "@/components/PageBanner";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with AI Travels and Tours in Kathmandu, Nepal to plan your custom trek, cultural tour, safari, or mountain flight.",
};

export default function ContactPage() {
  return (
    <>
      <PageBanner
        eyebrow="Start Planning"
        title={`Contact ${SITE_CONFIG.name}`}
        description="Have questions about Everest Base Camp, Pokhara adventures, or custom family itineraries? Send us a message below."
        imageSrc="/images/upper-mustang.jpg"
        imageAlt="Upper Mustang Himalayan landscape in Nepal"
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Contact Details */}
          <FadeUp className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl bg-slate-50 p-6 ring-1 ring-navy/10 sm:p-8">
              <h2 className="font-heading text-xl font-bold text-navy">
                Kathmandu Office
              </h2>
              <p className="mt-2 text-sm text-navy/70">
                Contact details below are clearly marked placeholders for this
                frontend client demo.
              </p>

              <ul className="mt-6 space-y-4 text-sm text-navy/85">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-sky" />
                  <div>
                    <div className="font-semibold text-navy">Address</div>
                    <div>{SITE_CONFIG.contact.address}</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-sky" />
                  <div>
                    <div className="font-semibold text-navy">Phone</div>
                    <div>{SITE_CONFIG.contact.phone}</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-sky" />
                  <div>
                    <div className="font-semibold text-navy">WhatsApp</div>
                    <div>{SITE_CONFIG.contact.whatsappDisplay}</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-sky" />
                  <div>
                    <div className="font-semibold text-navy">Email</div>
                    <div>{SITE_CONFIG.contact.email}</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-sky" />
                  <div>
                    <div className="font-semibold text-navy">Office Hours</div>
                    <div>{SITE_CONFIG.contact.hours}</div>
                  </div>
                </li>
              </ul>
            </div>
          </FadeUp>

          {/* Enquiry Form */}
          <FadeUp delay={0.1} className="lg:col-span-7">
            <div className="rounded-3xl bg-white p-6 shadow-md ring-1 ring-navy/10 sm:p-8">
              <h2 className="font-heading text-xl font-bold text-navy">
                Send a Trip Enquiry
              </h2>
              <p className="mt-1 mb-6 text-sm text-navy/65">
                Includes client-side validation and a demo confirmation state.
              </p>
              <ContactForm />
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
