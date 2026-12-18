import { Phone } from "lucide-react";
import { CLINIC, HERO_WA_URL } from "@/data/clinic";
import WhatsAppIcon from "@/components/WhatsAppIcon";

export default function MobileActionBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 border-t border-line shadow-[0_-8px_30px_rgba(10,36,43,0.15)] md:hidden"
      data-testid="mobile-sticky-action-bar"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <a
        href={CLINIC.phoneHref}
        data-testid="mobile-call-cta"
        className="flex items-center justify-center gap-2 bg-teal py-4 text-sm font-bold text-white active:bg-teal-light"
      >
        <Phone className="h-4 w-4" /> Call Now
      </a>
      <a
        href={HERO_WA_URL}
        target="_blank"
        rel="noopener noreferrer"
        data-testid="mobile-whatsapp-cta"
        className="flex items-center justify-center gap-2 bg-gold py-4 text-sm font-bold text-forest active:bg-gold-light"
      >
        <WhatsAppIcon className="h-4 w-4" /> WhatsApp Booking
      </a>
    </div>
  );
}
