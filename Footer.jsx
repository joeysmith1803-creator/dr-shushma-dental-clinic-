import { Phone, MapPin, Clock, ShieldCheck, Accessibility, CreditCard } from "lucide-react";
import { CLINIC, NAV_LINKS, waLink } from "@/data/clinic";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import LogoMark from "@/components/Logo";

export default function Footer() {
  return (
    <footer className="grain relative overflow-hidden bg-forest text-alabaster" data-testid="clinic-main-footer">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:py-20">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3">
            <span className="rounded-full ring-1 ring-gold/40">
              <LogoMark className="h-11 w-11" />
            </span>
            <span className="font-serif text-lg font-bold leading-tight">
              Dr. Sushma<br />Dental Clinic
            </span>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-alabaster/65">
            16+ years of painless, precision dentistry for the families of
            Jacobpura, Sector 12 and Sadar Bazar — led by Dr. Sushma Yadav,
            BDS, Triple Diploma Specialist.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <span className="flex items-center gap-1.5 rounded-full border border-gold/30 px-3 py-1.5 text-[11px] font-semibold text-gold">
              <ShieldCheck className="h-3.5 w-3.5" /> HSDC Reg. {CLINIC.regNo}
            </span>
            <span className="rounded-full border border-gold/30 px-3 py-1.5 text-[11px] font-semibold text-gold">
              IDA Member
            </span>
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-gold">Explore</h4>
          <ul className="mt-5 space-y-3 text-sm">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} data-testid="footer-nav-link" className="text-alabaster/70 transition-colors hover:text-gold">
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#appointment" className="text-alabaster/70 transition-colors hover:text-gold">
                Book an Appointment
              </a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-gold">Contact</h4>
          <ul className="mt-5 space-y-4 text-sm text-alabaster/70">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span className="leading-relaxed">{CLINIC.address}</span>
            </li>
            <li>
              <a href={CLINIC.phoneHref} data-testid="footer-phone-link" className="flex items-center gap-3 transition-colors hover:text-gold">
                <Phone className="h-4 w-4 shrink-0 text-gold" /> {CLINIC.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={waLink("Hello Dr. Sushma, I would like to book a dental appointment at your Sector 12 clinic.")}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="footer-whatsapp-link"
                className="flex items-center gap-3 transition-colors hover:text-gold"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0 text-gold" /> WhatsApp Booking
              </a>
            </li>
          </ul>
        </div>

        {/* Hours & amenities */}
        <div>
          <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-gold">Hours & Comforts</h4>
          <div className="mt-5 flex items-start gap-3 text-sm text-alabaster/70">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
            <span>
              {CLINIC.days}: {CLINIC.hours}
              <span className="mt-1 block text-xs text-alabaster/50">
                Open all 7 days, including Sundays
              </span>
            </span>
          </div>
          <ul className="mt-5 space-y-3 text-sm text-alabaster/70">
            <li className="flex items-center gap-3">
              <CreditCard className="h-4 w-4 shrink-0 text-gold" /> UPI & NFC mobile payments accepted
            </li>
            <li className="flex items-center gap-3">
              <Accessibility className="h-4 w-4 shrink-0 text-gold" /> Wheelchair accessible restroom
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-alabaster/45 sm:flex-row sm:px-6">
          <p>© {new Date().getFullYear()} {CLINIC.name} • Sector 12, Gurugram, Haryana</p>
          <p>Registered with the Haryana State Dental Council — Reg. No. {CLINIC.regNo}</p>
        </div>
      </div>
    </footer>
  );
}
