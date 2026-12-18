import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { GraduationCap, ScanLine, IndianRupee, HeartHandshake, Award, BadgeCheck } from "lucide-react";
import { CLINIC, waLink } from "@/data/clinic";
import { IMG } from "@/data/images";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import Reveal from "@/components/Reveal";

const CREDENTIALS = [
  "BDS — SGT University, Gurugram (2010)",
  "Diploma in Endodontics (2011)",
  "Diploma in Orthodontics (2011)",
  "Diploma in Oral Surgery (2012)",
  `Haryana State Dental Council — Reg. No. ${CLINIC.regNo}`,
  "Member, Indian Dental Association (IDA)",
];

const PROMISES = [
  {
    icon: ScanLine,
    title: "A diagnosis you can see",
    text: "Every diagnosis is explained clearly on-screen with digital X-rays — before any treatment begins, never after.",
  },
  {
    icon: IndianRupee,
    title: "Honest, transparent pricing",
    text: "A clear estimate upfront and zero unnecessary charges. Sixteen years of reviews repeat the same thing: no hidden fees.",
  },
  {
    icon: HeartHandshake,
    title: "Gentle, painless treatment",
    text: "From single-sitting root canals to atraumatic extractions, comfort comes first — for anxious patients and children alike.",
  },
];

export default function DoctorSection() {
  const photoRef = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: photoRef,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-6%", "6%"]);

  return (
    <section
      id="about"
      className="grain relative overflow-hidden bg-forest py-20 lg:py-28"
      data-testid="doctor-authority-section"
    >
      <div className="pointer-events-none absolute -top-32 right-0 h-[420px] w-[420px] rounded-full bg-gold/10 blur-[110px]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        {/* Real photo in arch-clipped frame */}
        <Reveal className="relative">
          <div className="absolute -inset-4 rounded-t-[260px] rounded-b-[2.5rem] border border-gold/25" />
          <div
            ref={photoRef}
            className="relative overflow-hidden rounded-t-[240px] rounded-b-[2rem] shadow-2xl shadow-black/30"
          >
            <motion.img
              src={IMG.doctorPhoto}
              alt="Dr. Sushma Yadav with a smiling patient inside her Sector 12 clinic"
              style={{ y: imgY, scale: 1.12 }}
              className="h-[460px] w-full object-cover sm:h-[540px] will-change-transform"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest/60 via-transparent to-transparent" />
          </div>
          <div className="glass absolute -bottom-6 left-6 right-6 flex items-center justify-between gap-4 rounded-2xl px-5 py-4 shadow-xl sm:left-10 sm:right-10">
            <div>
              <p className="font-serif text-2xl font-bold text-teal">16+ Years</p>
              <p className="text-xs font-medium text-mist">of Clinical Excellence, since 2010</p>
            </div>
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold/15 text-gold-dark">
              <Award className="h-5 w-5" />
            </span>
          </div>
        </Reveal>

        {/* Copy */}
        <div className="pt-8 lg:pt-0">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-gold">
              Meet Your Dentist
            </p>
            <h2 className="text-balance mt-4 font-serif text-3xl font-bold text-white sm:text-4xl lg:text-[2.75rem]">
              Dr. Sushma Yadav —{" "}
              <span className="italic text-gold">BDS, Triple Diploma Specialist</span>
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-alabaster/75 sm:text-lg">
              From her BDS at SGT University, Gurugram in 2010 to sixteen years of
              continuous practice on Old Railway Road, Dr. Sushma has grown with her
              patients — treating children she first saw as toddlers and grandparents
              who trust her with their full smiles. Her triple specialisation means
              most families never need a referral: endodontics, orthodontics and oral
              surgery, all under one roof.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="mt-7 grid gap-2.5 sm:grid-cols-2" data-testid="doctor-credentials-badges">
              {CREDENTIALS.map((c) => (
                <li
                  key={c}
                  className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-alabaster/90 backdrop-blur-sm"
                >
                  <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {PROMISES.map((p, i) => (
              <Reveal key={p.title} delay={0.15 + i * 0.08} className="h-full">
                <div className="h-full rounded-2xl border border-gold/20 bg-teal/40 p-5 backdrop-blur-sm transition-colors duration-300 hover:border-gold/50">
                  <p.icon className="h-6 w-6 text-gold" />
                  <h3 className="mt-3 text-sm font-bold text-white">{p.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-alabaster/70">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.35}>
            <a
              href={waLink("Hello Dr. Sushma, I would like to book a consultation with you at your Sector 12 clinic.")}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="doctor-consultation-whatsapp-btn"
              className="mt-9 inline-flex items-center gap-2.5 rounded-full bg-gold px-7 py-4 text-sm font-bold text-forest shadow-xl shadow-gold/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-light"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Consult Dr. Sushma on WhatsApp
              <BadgeCheck className="h-4 w-4" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
