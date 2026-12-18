const ITEMS = [
  "16+ Years of Clinical Excellence",
  "Painless Single-Sitting RCT",
  "Permanent Dental Implants",
  "Clear Aligners & Braces",
  "Smile Design & Whitening",
  "Open All 7 Days • 9 AM – 9 PM",
  "4.9 Rated by 220+ Families",
];

function Row({ hidden }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {ITEMS.map((item, i) => (
        <span key={i} className="flex items-center">
          <span className="whitespace-nowrap px-6 font-serif text-lg italic text-forest sm:px-10 sm:text-2xl">
            {item}
          </span>
          <span className="h-2 w-2 rotate-45 bg-teal/70" />
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <div
      className="marquee overflow-hidden border-y border-gold-dark/30 bg-gold py-4 sm:py-5"
      data-testid="editorial-marquee"
    >
      <div className="marquee-track flex w-max will-change-transform">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}
