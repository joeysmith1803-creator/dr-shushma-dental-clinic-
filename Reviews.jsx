import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, BadgeCheck, Quote, Star } from "lucide-react";
import { CLINIC, REVIEWS } from "@/data/clinic";
import Reveal from "@/components/Reveal";

export default function Reviews() {
  const [idx, setIdx] = useState(0);
  const review = REVIEWS[idx];
  const step = (d) => setIdx((idx + d + REVIEWS.length) % REVIEWS.length);

  return (
    <section id="reviews" className="relative bg-sand py-20 lg:py-28" data-testid="patient-reviews-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold tracking-[0.22em] uppercase text-gold-dark">
            Verified Patient Stories
          </p>
          <h2 className="text-balance mt-4 font-serif text-3xl font-bold text-teal sm:text-4xl lg:text-[2.75rem]">
            The families of Sector 12{" "}
            <span className="italic text-gold-dark">say it best</span>
          </h2>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-steel">
            <span className="flex items-center gap-1.5 font-semibold text-teal">
              <Star className="h-4 w-4 fill-gold text-gold" /> {CLINIC.rating} on Google
            </span>
            <span>•</span>
            <span><strong className="text-teal">{CLINIC.reviewsGoogle}</strong> verified patient reviews</span>
            <span>•</span>
            <span><strong className="text-teal">{CLINIC.justdial}</strong> ratings on Justdial</span>
          </div>
        </Reveal>

        <Reveal delay={0.12} className="relative mx-auto mt-12 max-w-3xl">
          <div className="relative min-h-[300px] sm:min-h-[260px]">
            <AnimatePresence mode="wait">
              <motion.figure
                key={idx}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                data-testid="patient-review-card"
                className="relative rounded-[2rem] border border-line bg-white p-8 shadow-[0_30px_60px_-30px_rgba(15,76,92,0.25)] sm:p-12"
              >
                <Quote className="absolute -top-5 left-8 h-10 w-10 rotate-180 rounded-full bg-gold p-2.5 text-white shadow-lg" />
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                  ))}
                </div>
                <blockquote className="mt-5 font-serif text-lg italic leading-relaxed text-ink sm:text-2xl sm:leading-relaxed">
                  “{review.quote}”
                </blockquote>
                <figcaption className="mt-6 flex flex-wrap items-center gap-3 text-sm">
                  <span className="flex items-center gap-1.5 rounded-full bg-teal/5 px-3 py-1.5 font-semibold text-teal">
                    <BadgeCheck className="h-4 w-4 text-teal" /> Verified Google Review
                  </span>
                  <span className="rounded-full bg-gold/15 px-3 py-1.5 font-semibold text-gold-dark">
                    {review.tag}
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              onClick={() => step(-1)}
              data-testid="review-carousel-prev-btn"
              aria-label="Previous review"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-teal/20 bg-white text-teal transition-all hover:bg-teal hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <div className="flex gap-2">
              {REVIEWS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIdx(i)}
                  data-testid={`review-dot-${i}`}
                  aria-label={`Go to review ${i + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === idx ? "w-8 bg-gold" : "w-2 bg-teal/25 hover:bg-teal/50"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={() => step(1)}
              data-testid="review-carousel-next-btn"
              aria-label="Next review"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-teal/20 bg-white text-teal transition-all hover:bg-teal hover:text-white"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
