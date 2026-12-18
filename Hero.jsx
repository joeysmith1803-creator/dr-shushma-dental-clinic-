import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { Star, ShieldCheck, ArrowDown, PhoneCall } from "lucide-react";
import { CLINIC, HERO_WA_URL } from "@/data/clinic";
import { IMG } from "@/data/images";
import WhatsAppIcon from "@/components/WhatsAppIcon";

const ease = [0.22, 1, 0.36, 1];

const LINES = [
  [{ t: "16+ Years of Painless," }],
  [{ t: "Precision Dentistry", italic: true }, { t: " in" }],
  [{ t: "the Heart of Gurugram." }],
];

function KineticHeadline() {
  const reduce = useReducedMotion();
  return (
    <h1
      data-testid="hero-headline"
      className="text-balance mt-5 font-serif text-4xl font-bold leading-[1.12] tracking-tight text-teal sm:text-5xl lg:text-[3.6rem]"
    >
      {LINES.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.14em] -mb-[0.14em]">
          <motion.span
            className="block pr-3"
            initial={reduce ? { y: 0 } : { y: "115%", rotate: 2 }}
            animate={{ y: 0, rotate: 0 }}
            transition={{ duration: 1, delay: 0.25 + i * 0.14, ease }}
          >
            {line.map((seg, j) =>
              seg.italic ? (
                <span key={j} className="italic text-gold-dark">
                  {seg.t}
                </span>
              ) : (
                <span key={j}>{seg.t}</span>
              )
            )}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}

export default function Hero() {
  const imgWrap = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: imgWrap,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-7%", "7%"]);
  const cardsY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["5%", "-9%"]);

  return (
    <section id="top" className="relative overflow-hidden bg-alabaster">
      {/* ambient gold glow */}
      <div className="pointer-events-none absolute -top-40 -right-40 h-[540px] w-[540px] rounded-full bg-gold/15 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-52 -left-40 h-[460px] w-[460px] rounded-full bg-teal/10 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 pt-14 pb-20 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pt-20 lg:pb-28">
        {/* Left — editorial type */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease }}
            className="text-xs font-semibold tracking-[0.22em] uppercase text-gold-dark"
          >
            Sector 12, Gurugram • Practicing since 2010
          </motion.p>

          <KineticHeadline />

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.78, ease }}
            className="mt-6 max-w-xl text-base leading-relaxed text-steel sm:text-lg"
          >
            Led by Dr. Sushma Yadav (BDS, Triple Diploma Specialist), trusted by
            220+ five-star families near Kabir Bhawan Chowk, Sector 12.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.88, ease }}
            className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <a
              href={HERO_WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="hero-primary-whatsapp-button"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-teal px-7 py-4 text-sm font-semibold text-white shadow-xl shadow-teal/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-teal-light hover:shadow-2xl hover:shadow-teal/30"
            >
              <WhatsAppIcon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
              Book Instant WhatsApp Appointment
            </a>
            <a
              href="#treatments"
              data-testid="hero-explore-treatments-button"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-teal/25 bg-white/60 px-7 py-4 text-sm font-semibold text-teal transition-all duration-300 hover:border-gold hover:bg-gold/10"
            >
              Explore Treatments
              <ArrowDown className="h-4 w-4 transition-transform duration-300 hover:translate-y-0.5" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.05 }}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-steel"
          >
            <span className="flex items-center gap-1.5 font-semibold text-teal">
              <Star className="h-4 w-4 fill-gold text-gold" /> {CLINIC.rating} Google Rating
            </span>
            <span className="h-4 w-px bg-line" />
            <span>
              <strong className="text-teal">{CLINIC.reviewsCard}</strong> Verified Reviews
            </span>
            <span className="h-4 w-px bg-line" />
            <span>
              Open <strong className="text-teal">All 7 Days</strong> • 9 AM – 9 PM
            </span>
          </motion.div>
        </div>

        {/* Right — visual composition with parallax */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.35, ease }}
          className="relative"
        >
          <div ref={imgWrap} className="relative">
            <div className="relative overflow-hidden rounded-[2rem] border border-gold/25 shadow-[0_40px_80px_-30px_rgba(15,76,92,0.35)]">
              <motion.img
                src={IMG.operatory}
                alt="Sterile modern dental operatory at Dr. Sushma Dental Clinic, Sector 12 Gurugram"
                style={{ y: imgY, scale: 1.12 }}
                className="h-[420px] w-full object-cover sm:h-[500px] lg:h-[560px] will-change-transform"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest/25 via-transparent to-transparent" />
            </div>

            {/* Floating cards (parallax layer) */}
            <motion.div style={{ y: cardsY }} className="pointer-events-none absolute inset-0">
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                data-testid="hero-google-trust-badge"
                className="glass pointer-events-auto absolute -top-5 right-4 rounded-2xl px-5 py-4 shadow-xl shadow-forest/10 sm:-right-6"
              >
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                  ))}
                </div>
                <p className="mt-1.5 font-serif text-2xl font-bold text-teal">
                  {CLINIC.rating}{" "}
                  <span className="text-sm font-medium text-steel">
                    ({CLINIC.reviewsCard} Google Reviews)
                  </span>
                </p>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
                className="glass pointer-events-auto absolute -bottom-6 left-4 flex items-center gap-3 rounded-2xl px-5 py-4 shadow-xl shadow-forest/10 sm:-left-6"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-teal/10 text-teal">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <span className="leading-tight">
                  <span className="block text-sm font-bold text-ink">
                    Haryana State Dental Council Certified
                  </span>
                  <span className="block text-xs text-mist">
                    Reg. No. {CLINIC.regNo} • IDA Member
                  </span>
                </span>
              </motion.div>

              <motion.a
                href={CLINIC.phoneHref}
                data-testid="hero-call-chip"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
                className="glass-dark pointer-events-auto absolute top-6 left-4 flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold text-white sm:left-6"
              >
                <PhoneCall className="h-3.5 w-3.5 text-gold" /> Direct line: {CLINIC.phoneDisplay}
              </motion.a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
