import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Menu, X } from "lucide-react";
import { CLINIC, HERO_WA_URL, NAV_LINKS } from "@/data/clinic";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import LogoMark from "@/components/Logo";

function Logo() {
  return (
    <a href="#top" className="flex items-center gap-3" data-testid="navbar-logo">
      <LogoMark className="h-11 w-11 drop-shadow-md" />
      <span className="leading-tight">
        <span className="block font-serif font-bold text-teal text-lg">
          Dr. Sushma Dental Clinic
        </span>
        <span className="block text-[11px] font-medium tracking-[0.18em] uppercase text-gold-dark">
          Sector 12 • Gurugram
        </span>
      </span>
    </a>
  );
}

export default function TopBar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [openNow, setOpenNow] = useState(true);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const h = new Date().getHours();
    setOpenNow(h >= 9 && h < 21);
  }, []);

  return (
    <div data-testid="main-navbar">
      {/* Trust bar */}
      <div className="bg-forest text-alabaster/90 text-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 sm:px-6">
          <div className="flex items-center gap-2" data-testid="live-status-badge">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-pulse-dot rounded-full bg-emerald-400" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="font-medium tracking-wide">
              {openNow ? "Open Now" : "Opens 9:00 AM"} • Open Today: 9:00 AM – 9:00 PM • Sector 12, Gurugram
            </span>
          </div>
          <div className="hidden items-center gap-4 md:flex">
            <span className="text-gold-light/80">HSDC Reg. {CLINIC.regNo} • IDA Member</span>
            <a
              href={CLINIC.phoneHref}
              data-testid="trustbar-phone-link"
              className="flex items-center gap-1.5 font-semibold text-white transition-colors hover:text-gold"
            >
              <Phone className="h-3.5 w-3.5" /> {CLINIC.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Sticky glass navbar */}
      <header
        className={`sticky top-0 z-40 border-b transition-all duration-300 ${
          scrolled
            ? "bg-alabaster/90 backdrop-blur-xl border-line shadow-[0_8px_30px_rgba(15,76,92,0.08)]"
            : "bg-alabaster/70 backdrop-blur-md border-line/60"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Logo />
          <nav className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="nav-link text-sm font-medium text-steel transition-colors hover:text-teal"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a
              href={CLINIC.phoneHref}
              data-testid="nav-phone-call-button"
              className="hidden items-center gap-2 rounded-full border border-teal/25 px-4 py-2.5 text-sm font-semibold text-teal transition-all hover:border-teal hover:bg-teal hover:text-white lg:flex"
            >
              <Phone className="h-4 w-4" /> {CLINIC.phoneDisplay}
            </a>
            <a
              href={HERO_WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="nav-whatsapp-cta-button"
              className="hidden items-center gap-2 rounded-full bg-teal px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-teal/25 transition-all hover:bg-teal-light hover:shadow-xl sm:flex"
            >
              <WhatsAppIcon className="h-4 w-4" /> Book on WhatsApp
            </a>
            <button
              onClick={() => setOpen(!open)}
              data-testid="nav-mobile-menu-toggle"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-teal md:hidden"
              aria-label="Toggle menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {open && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden border-t border-line bg-alabaster/95 backdrop-blur-xl md:hidden"
              data-testid="nav-mobile-menu"
            >
              <div className="flex flex-col gap-1 px-4 py-3">
                {NAV_LINKS.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-3 py-3 text-sm font-medium text-ink transition-colors hover:bg-sand"
                  >
                    {l.label}
                  </a>
                ))}
                <a
                  href={HERO_WA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 flex items-center justify-center gap-2 rounded-full bg-teal px-5 py-3 text-sm font-semibold text-white"
                >
                  <WhatsAppIcon className="h-4 w-4" /> Book on WhatsApp
                </a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </div>
  );
}
