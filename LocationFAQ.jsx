import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { MapPin, Navigation, Clock, Phone, CreditCard, Accessibility, CalendarCheck2 } from "lucide-react";
import { CLINIC, FAQS } from "@/data/clinic";
import { IMG } from "@/data/images";
import Reveal from "@/components/Reveal";

export default function LocationFAQ() {
  return (
    <section id="visit" className="relative bg-alabaster py-20 lg:py-28" data-testid="clinic-location-guide">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.22em] uppercase text-gold-dark">
            Visit the Clinic
          </p>
          <h2 className="text-balance mt-4 font-serif text-3xl font-bold text-teal sm:text-4xl lg:text-[2.75rem]">
            Easy to find, on <span className="italic text-gold-dark">Old Railway Road</span>
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Left: real storefront photo + map + landmarks */}
          <div className="space-y-6">
            <Reveal>
              <div className="relative overflow-hidden rounded-[1.75rem] border border-line shadow-[0_24px_50px_-24px_rgba(15,76,92,0.3)]">
                <img
                  src={IMG.storefront}
                  alt="Dr. Sushma Dental Clinic storefront signboard on Old Railway Road, Sector 12, Gurugram"
                  className="h-64 w-full scale-[1.28] object-cover object-[62%_72%] sm:h-72"
                />
                <span className="glass absolute bottom-4 left-4 rounded-full px-4 py-2 text-xs font-semibold text-teal">
                  Our clinic — open till 9 PM, every day
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="overflow-hidden rounded-[1.75rem] border border-line shadow-[0_24px_50px_-24px_rgba(15,76,92,0.3)]">
                <iframe
                  title="Dr. Sushma Dental Clinic on Google Maps — Sector 12, Gurugram"
                  src={CLINIC.mapEmbed}
                  data-testid="google-map-iframe"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-72 w-full border-0 sm:h-80"
                />
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="rounded-[1.75rem] border border-line bg-white p-6 sm:p-7">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-teal/10 text-teal">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <p className="text-sm leading-relaxed text-steel">{CLINIC.address}</p>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {CLINIC.landmarks.map((l) => (
                    <span
                      key={l}
                      className="rounded-full border border-gold/40 bg-gold/10 px-3.5 py-1.5 text-xs font-semibold text-gold-dark"
                    >
                      {l}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={CLINIC.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="get-directions-button"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-teal px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-teal/20 transition-all hover:bg-teal-light"
                  >
                    <Navigation className="h-4 w-4" /> Get Directions
                  </a>
                  <a
                    href={CLINIC.phoneHref}
                    data-testid="location-call-button"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-teal/25 px-5 py-3.5 text-sm font-semibold text-teal transition-all hover:bg-teal hover:text-white"
                  >
                    <Phone className="h-4 w-4" /> {CLINIC.phoneDisplay}
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right: hours + amenities + FAQ */}
          <div>
            <Reveal>
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-line bg-white p-5">
                  <Clock className="h-5 w-5 text-gold-dark" />
                  <p className="mt-3 text-sm font-bold text-ink">Mon – Sun</p>
                  <p className="text-xs text-mist">9:00 AM – 9:00 PM, all 7 days</p>
                </div>
                <div className="rounded-2xl border border-line bg-white p-5">
                  <CreditCard className="h-5 w-5 text-gold-dark" />
                  <p className="mt-3 text-sm font-bold text-ink">UPI & NFC Accepted</p>
                  <p className="text-xs text-mist">GPay, PhonePe, Paytm, tap-to-pay</p>
                </div>
                <div className="rounded-2xl border border-line bg-white p-5">
                  <Accessibility className="h-5 w-5 text-gold-dark" />
                  <p className="mt-3 text-sm font-bold text-ink">Wheelchair Friendly</p>
                  <p className="text-xs text-mist">Accessible restroom on site</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-8" data-testid="faq-accordion-container">
                <h3 className="font-serif text-2xl font-bold text-teal">
                  Questions patients ask us
                </h3>
                <Accordion type="single" collapsible className="mt-5">
                  {FAQS.map((f, i) => (
                    <AccordionItem key={i} value={`faq-${i}`} className="border-line">
                      <AccordionTrigger className="text-left text-sm font-semibold text-ink hover:text-teal hover:no-underline sm:text-base">
                        {f.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-sm leading-relaxed text-steel">
                        {f.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-8 flex items-center gap-4 rounded-2xl border border-gold/40 bg-gold/10 p-5">
                <CalendarCheck2 className="h-6 w-6 shrink-0 text-gold-dark" />
                <p className="text-sm leading-relaxed text-steel">
                  <strong className="text-ink">Appointments recommended.</strong> Same-day
                  slots usually available — book on WhatsApp or call and we will fit you
                  in.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
