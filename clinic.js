export const CLINIC = {
  name: "Dr. Sushma Dental Clinic",
  doctor: "Dr. Sushma Yadav",
  phoneDisplay: "+91 99998 93586",
  phoneHref: "tel:+919999893586",
  waNumber: "919999893586",
  hours: "9:00 AM – 9:00 PM",
  days: "Monday – Sunday",
  addressShort: "Old Railway Road, Sector 12, Gurugram",
  address:
    "Old Railway Road, Near Kabir Bhawan Chowk, Opposite Hans Eye Centre & Near Bhagwan Chowk, Jacobpura, Sector 12, Gurugram, Haryana 122001",
  regNo: "HN4535-A",
  rating: "4.9",
  reviewsGoogle: "220+",
  reviewsCard: "222+",
  justdial: "234+",
  experience: "16+",
  mapEmbed:
    "https://www.google.com/maps?q=Dr.+Sushma+Dental+Clinic,+Old+Railway+Road,+Sector+12,+Gurugram,+Haryana+122001&output=embed",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Dr.+Sushma+Dental+Clinic,+Old+Railway+Road,+Sector+12,+Gurugram,+Haryana+122001",
  landmarks: [
    "Opposite Hans Eye Centre",
    "Near Kabir Bhawan Chowk",
    "Sector 12 / Sadar Bazar",
    "Jacobpura, Gurugram 122001",
  ],
};

export const waLink = (message) =>
  `https://wa.me/${CLINIC.waNumber}?text=${encodeURIComponent(message)}`;

export const HERO_WA_URL =
  "https://wa.me/919999893586?text=Hello%20Dr.%20Sushma%2C%20I%20would%20like%20to%20book%20a%20dental%20appointment%20at%20your%20Sector%2012%20clinic.";

export const NAV_LINKS = [
  { label: "About Dr. Sushma", href: "#about" },
  { label: "Treatments", href: "#treatments" },
  { label: "Reviews", href: "#reviews" },
  { label: "Visit Us", href: "#visit" },
];

export const TREATMENT_CATEGORIES = [
  { id: "restorative", label: "Restorative & Painless Endodontics" },
  { id: "implants", label: "Implants & Prosthetics" },
  { id: "orthodontics", label: "Orthodontics & Smile Design" },
  { id: "surgery", label: "Oral Surgery & Preventive Care" },
];

export const TREATMENTS = [
  {
    id: "rct",
    category: "restorative",
    icon: "Zap",
    name: "Single-Sitting & Laser Root Canal (RCT)",
    blurb:
      "An infected, badly decayed tooth saved in one visit — rotary endodontics with laser sterilisation and gentle anaesthesia, so you feel nothing but relief.",
  },
  {
    id: "fillings",
    category: "restorative",
    icon: "Feather",
    name: "Tooth-Colored Fillings",
    blurb:
      "Natural composite fillings matched shade-by-shade to your tooth — invisible to everyone, finished comfortably in a single sitting.",
  },
  {
    id: "pulpectomy",
    category: "restorative",
    icon: "ShieldPlus",
    name: "Pulpectomy",
    blurb:
      "A gentle, child-friendly deep clean for an infected baby tooth — fast pain relief that keeps the little tooth safely in place.",
  },
  {
    id: "implants",
    category: "implants",
    icon: "Anchor",
    name: "Permanent Dental Implants",
    blurb:
      "A titanium root that looks, feels and chews like your own tooth — eat, speak and smile with total, permanent confidence.",
  },
  {
    id: "prosthodontics",
    category: "implants",
    icon: "Puzzle",
    name: "Fixed Prosthodontics",
    blurb:
      "Permanently cemented replacement teeth that never come out — no removals, no adhesives, just a complete bite restored.",
  },
  {
    id: "zirconia",
    category: "implants",
    icon: "Gem",
    name: "Zirconia Crowns & Bridges",
    blurb:
      "Metal-free, high-strength ceramic crowns and bridges with lifelike translucency — built to last years and impossible to spot.",
  },
  {
    id: "dentures",
    category: "implants",
    icon: "Smile",
    name: "Full / Partial Dentures",
    blurb:
      "Comfortable, precisely fitted dentures that restore your chewing, your speech and the natural fullness of your face.",
  },
  {
    id: "braces",
    category: "orthodontics",
    icon: "MoveHorizontal",
    name: "Teeth Straightening & Braces Adjustment",
    blurb:
      "Guided alignment with regular, careful adjustments — for children, teenagers and adults who want a straighter, healthier bite.",
  },
  {
    id: "aligners",
    category: "orthodontics",
    icon: "Wind",
    name: "Clear Aligners",
    blurb:
      "Nearly invisible, removable aligners that straighten your teeth discreetly — no wires, no brackets, no one needs to know.",
  },
  {
    id: "gingivoplasty",
    category: "orthodontics",
    icon: "Wand2",
    name: "Laser Gingivoplasty & Gum Depigmentation",
    blurb:
      "Laser-precise gum contouring and dark-pigment removal for even, healthy pink gums — quick treatment, minimal downtime.",
  },
  {
    id: "whitening",
    category: "orthodontics",
    icon: "Sparkles",
    name: "Teeth Whitening",
    blurb:
      "Safe, dentist-supervised whitening that lifts years of chai and coffee stains — visibly brighter in a single session.",
  },
  {
    id: "wisdom",
    category: "surgery",
    icon: "Sparkle",
    name: "Painless Wisdom Tooth Extraction",
    blurb:
      "Atraumatic removal of impacted or painful wisdom teeth with meticulous technique and calm, clearly-explained aftercare.",
  },
  {
    id: "maxillofacial",
    category: "surgery",
    icon: "Stethoscope",
    name: "Oral & Maxillofacial Procedures",
    blurb:
      "Specialist surgical care of the mouth, jaws and face — from cysts to complex extractions — handled with precision and honesty.",
  },
  {
    id: "tmj",
    category: "surgery",
    icon: "Activity",
    name: "TMJ / Jaw Pain Management",
    blurb:
      "Lasting relief for jaw pain, clicking and tension headaches through bite analysis, splint therapy and habit correction.",
  },
  {
    id: "scaling",
    category: "surgery",
    icon: "Droplets",
    name: "Ultrasonic Scaling & Bleeding Gum Care",
    blurb:
      "Gentle ultrasonic cleaning that lifts tartar and stops bleeding gums before they advance into serious gum disease.",
  },
];

export const REVIEWS = [
  {
    quote:
      "It was an amazing experience of root canals, implant and scaling — painless and smooth. Dr. Sushma explains everything clearly with genuine prices.",
    tag: "Root Canal, Implant & Scaling",
  },
  {
    quote:
      "Practicing for 16 years — she never takes extra charges from patients and is a very skilled and experienced dentist.",
    tag: "Long-time Patient",
  },
  {
    quote:
      "I was not able to chew food; she gave me a fixed prosthesis implant. Explained everything with X-Ray.",
    tag: "Fixed Prosthesis Implant",
  },
];

export const FAQS = [
  {
    q: "Is single-sitting root canal treatment really painless?",
    a: "Yes. Dr. Sushma uses gentle local anaesthesia, rotary endodontics and laser sterilisation to complete most root canals in a single visit. The tooth is fully numbed before any work begins — most patients say it feels no different from a normal filling, and you leave with your own tooth saved.",
  },
  {
    q: "How long do dental implants last?",
    a: "A well-planned titanium implant, placed with proper hygiene and maintained with regular check-ups, can last twenty years to a lifetime. The crown on top may need periodic review over the years. You will see your digital X-ray, understand the full plan, and get a clear written estimate before anything begins.",
  },
  {
    q: "Are you open on Sundays?",
    a: "Yes — the clinic is open all 7 days, Monday to Sunday, 9:00 AM to 9:00 PM, including Sundays and most holidays. Walk-ins are welcome, but appointments are recommended so your waiting time stays minimal.",
  },
  {
    q: "Do you accept UPI and digital payments?",
    a: "Yes. We accept all UPI apps (GPay, PhonePe, Paytm), NFC tap-to-pay cards and mobile payments right at the chair — so there is no need to carry cash for your visit.",
  },
];

export const WIDGET_CONCERNS = [
  "Toothache / RCT",
  "Dental Implants",
  "Braces / Smile Makeover",
  "Wisdom Tooth",
  "Routine Cleaning",
];

export const WIDGET_DAYS = ["Today", "Tomorrow", "This Weekend", "Next Week"];

export const WIDGET_SLOTS = [
  "9:00 – 11:00 AM",
  "11:00 AM – 1:00 PM",
  "1:00 – 4:00 PM",
  "4:00 – 7:00 PM",
  "7:00 – 9:00 PM",
];

export const buildAppointmentMessage = ({ name, concern, day, slot }) =>
  `Hello Dr. Sushma, I would like to book a dental appointment.\n\n• Name: ${name}\n• Concern: ${concern}\n• Preferred Day: ${day}\n• Preferred Time: ${slot}\n\nPlease confirm my appointment. Thank you!`;
