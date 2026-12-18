import { useMemo, useState } from "react";
import { CalendarCheck2, Clock, PartyPopper, PhoneCall } from "lucide-react";
import {
  CLINIC, WIDGET_CONCERNS, WIDGET_DAYS, WIDGET_SLOTS,
  buildAppointmentMessage, waLink,
} from "@/data/clinic";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import Reveal from "@/components/Reveal";

function Chip({ selected, onClick, children, testid }) {
  return (
    <button
      onClick={onClick}
      data-testid={testid}
      className={`rounded-full border px-4 py-2.5 text-sm font-medium transition-all duration-200 ${
        selected
          ? "border-teal bg-teal text-white shadow-md shadow-teal/25"
          : "border-line bg-white text-steel hover:border-gold hover:text-teal"
      }`}
    >
      {children}
    </button>
  );
}

export default function AppointmentWidget() {
  const [concern, setConcern] = useState("");
  const [day, setDay] = useState("");
  const [slot, setSlot] = useState("");
  const [name, setName] = useState("");

  const ready = name.trim() && concern && day && slot;

  const message = useMemo(
    () => buildAppointmentMessage({ name: name.trim() || "—", concern: concern || "—", day: day || "—", slot: slot || "—" }),
    [name, concern, day, slot]
  );

  const confirm = () => {
    if (!ready) return;
    window.open(waLink(buildAppointmentMessage({ name: name.trim(), concern, day, slot })), "_blank");
  };

  return (
    <section id="appointment" className="grain relative overflow-hidden bg-teal py-20 lg:py-28">
      <div className="pointer-events-none absolute -bottom-40 -right-24 h-[460px] w-[460px] rounded-full bg-gold/15 blur-[110px]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal>
          <p className="text-xs font-semibold tracking-[0.22em] uppercase text-gold">
            Instant Appointment
          </p>
          <h2 className="text-balance mt-4 font-serif text-3xl font-bold text-white sm:text-4xl lg:text-[2.75rem]">
            Book in under <span className="italic text-gold">30 seconds</span>
          </h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-alabaster/80 sm:text-lg">
            Tell us what is bothering you and when you would like to come in. Your
            appointment request opens straight in WhatsApp — Dr. Sushma's team confirms
            your slot personally.
          </p>
          <ul className="mt-8 space-y-4 text-sm text-alabaster/85">
            <li className="flex items-center gap-3">
              <CalendarCheck2 className="h-5 w-5 text-gold" /> Open all 7 days — Monday to Sunday, 9:00 AM – 9:00 PM
            </li>
            <li className="flex items-center gap-3">
              <Clock className="h-5 w-5 text-gold" /> Appointments recommended; walk-ins accommodated between slots
            </li>
            <li className="flex items-center gap-3">
              <PartyPopper className="h-5 w-5 text-gold" /> No forms, no logins — just one WhatsApp tap
            </li>
          </ul>
          <a
            href={CLINIC.phoneHref}
            data-testid="widget-phone-alt-link"
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-gold/40 px-5 py-3 text-sm font-semibold text-gold transition-colors hover:bg-gold hover:text-forest"
          >
            <PhoneCall className="h-4 w-4" /> Prefer to talk? {CLINIC.phoneDisplay}
          </a>
        </Reveal>

        <Reveal delay={0.12}>
          <div
            className="glass rounded-[1.75rem] p-6 shadow-2xl shadow-black/20 sm:p-8"
            data-testid="appointment-symptom-widget"
          >
            {/* Step 1 */}
            <div>
              <p className="text-xs font-bold tracking-[0.16em] uppercase text-gold-dark">1 — Your Concern</p>
              <div className="mt-3 flex flex-wrap gap-2" data-testid="symptom-select-options">
                {WIDGET_CONCERNS.map((c) => (
                  <Chip key={c} testid={`symptom-chip-${c.toLowerCase().replace(/[^a-z]+/g, "-")}`} selected={concern === c} onClick={() => setConcern(c)}>
                    {c}
                  </Chip>
                ))}
              </div>
            </div>
            {/* Step 2 */}
            <div className="mt-7 grid gap-6 sm:grid-cols-2">
              <div>
                <p className="text-xs font-bold tracking-[0.16em] uppercase text-gold-dark">2 — Preferred Day</p>
                <div className="mt-3 flex flex-wrap gap-2" data-testid="widget-day-select">
                  {WIDGET_DAYS.map((d) => (
                    <Chip key={d} testid={`day-chip-${d.toLowerCase().replace(/[^a-z]+/g, "-")}`} selected={day === d} onClick={() => setDay(d)}>
                      {d}
                    </Chip>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs font-bold tracking-[0.16em] uppercase text-gold-dark">3 — Time Slot (9 AM – 9 PM)</p>
                <div className="mt-3 flex flex-wrap gap-2" data-testid="time-slot-selector">
                  {WIDGET_SLOTS.map((s) => (
                    <Chip key={s} testid={`slot-chip-${s.replace(/[^a-z0-9]+/gi, "-")}`} selected={slot === s} onClick={() => setSlot(s)}>
                      {s}
                    </Chip>
                  ))}
                </div>
              </div>
            </div>
            {/* Step 4 */}
            <div className="mt-7">
              <p className="text-xs font-bold tracking-[0.16em] uppercase text-gold-dark">4 — Your Name</p>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Priya Sharma"
                data-testid="widget-patient-name-input"
                className="mt-3 w-full rounded-xl border border-line bg-white px-4 py-3.5 text-sm text-ink placeholder:text-mist focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
              />
            </div>

            {/* Live preview */}
            <div className="mt-6 rounded-xl border border-teal/15 bg-teal/5 p-4">
              <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-mist">
                Message preview
              </p>
              <p className="mt-2 whitespace-pre-line text-xs leading-relaxed text-steel">{message}</p>
            </div>

            <button
              onClick={confirm}
              disabled={!ready}
              data-testid="widget-confirm-whatsapp-button"
              className={`mt-6 flex w-full items-center justify-center gap-2.5 rounded-full px-6 py-4 text-sm font-bold transition-all duration-300 ${
                ready
                  ? "bg-forest text-white shadow-xl shadow-forest/25 hover:-translate-y-0.5 hover:bg-teal"
                  : "cursor-not-allowed bg-ink/10 text-ink/40"
              }`}
            >
              <WhatsAppIcon className="h-5 w-5" />
              {ready ? "Confirm via WhatsApp" : "Pick your concern, day, slot & name to continue"}
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
