import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Zap, Feather, ShieldPlus, Anchor, Puzzle, Gem, Smile, MoveHorizontal,
  Wind, Wand2, Sparkles, Sparkle, Stethoscope, Activity, Droplets, ArrowUpRight,
} from "lucide-react";
import { TREATMENTS, TREATMENT_CATEGORIES, waLink } from "@/data/clinic";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import Reveal from "@/components/Reveal";

const ICONS = {
  Zap, Feather, ShieldPlus, Anchor, Puzzle, Gem, Smile, MoveHorizontal,
  Wind, Wand2, Sparkles, Sparkle, Stethoscope, Activity, Droplets,
};

const TABS = [{ id: "all", label: "All Treatments" }, ...TREATMENT_CATEGORIES];

export default function Treatments() {
  const [active, setActive] = useState("all");
  const visible = active === "all" ? TREATMENTS : TREATMENTS.filter((t) => t.category === active);

  return (
    <section id="treatments" className="relative bg-alabaster py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.22em] uppercase text-gold-dark">
            Treatments & Specialties
          </p>
          <h2 className="text-balance mt-4 font-serif text-3xl font-bold text-teal sm:text-4xl lg:text-[2.75rem]">
            Complete specialist care,{" "}
            <span className="italic text-gold-dark">one gentle clinic</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-steel sm:text-lg">
            Every treatment below is performed in-house by Dr. Sushma — no referrals,
            no runaround. Pick a category, then book directly on WhatsApp.
          </p>
        </Reveal>

        {/* Filter tabs */}
        <Reveal delay={0.1}>
          <div
            className="mt-9 flex gap-2 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            data-testid="treatment-category-tabs"
          >
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => setActive(t.id)}
                data-testid={`treatment-tab-${t.id}`}
                className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                  active === t.id
                    ? "border-teal bg-teal text-white shadow-lg shadow-teal/25"
                    : "border-line bg-white text-steel hover:border-gold hover:text-teal"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Cards */}
        <motion.div layout className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((t, i) => {
              const Icon = ICONS[t.icon];
              return (
                <motion.article
                  layout
                  key={t.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, delay: i * 0.03 }}
                  data-testid="treatment-item-card"
                  className="group flex h-full flex-col rounded-2xl border border-line bg-white p-6 shadow-[0_2px_16px_rgba(15,76,92,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-[0_24px_48px_-16px_rgba(15,76,92,0.18)]"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold/12 text-gold-dark transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6 group-hover:bg-teal group-hover:text-gold">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 font-serif text-lg font-bold leading-snug text-ink">
                    {t.name}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-steel">{t.blurb}</p>
                  <a
                    href={waLink(`Hello Dr. Sushma, I would like to book a consultation for "${t.name}" at your Sector 12 clinic.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="treatment-book-whatsapp-link"
                    className="mt-5 inline-flex items-center justify-between gap-2 rounded-full border border-teal/15 bg-teal/5 px-4 py-2.5 text-sm font-semibold text-teal transition-all duration-300 hover:bg-teal hover:text-white"
                  >
                    <span className="flex items-center gap-2">
                      <WhatsAppIcon className="h-4 w-4" /> Book This Treatment
                    </span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
