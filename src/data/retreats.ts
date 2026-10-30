// Yoga retreats + Ayurveda course, condensed from content-raw/retreats.json,
// 5-days-retreat.json, 7-days-retreat.json and ayurveda.json (schedule times and
// FAQ answers taken from the live pages, which the scrape did not capture).
import type { Faq, Feature, Img, Retreat, ScheduleItem } from "./types";

const retreatSlides: Img[] = [
  { src: "/images/retreats/slider/yoga-retreat-in-bali-001.webp", alt: "Yoga retreat in Bali at Bali Yoga Ashram" },
  { src: "/images/retreats/slider/yoga-retreat-in-bali-002.webp", alt: "Guests practicing yoga on a Bali retreat" },
  { src: "/images/retreats/slider/yoga-retreat-in-bali-003.webp", alt: "Bali yoga retreat session in Ubud" },
  { src: "/images/retreats/slider/yoga-retreat-in-bali-004.webp", alt: "Bali Yoga Ashram retreat centre" },
];

const retreatSchedule: ScheduleItem[] = [
  { time: "06:00 – 08:00 AM", activity: "Asana and Pranayama" },
  { time: "08:30 – 09:30 AM", activity: "Breakfast" },
  { time: "09:30 AM – 01:30 PM", activity: "Excursion" },
  { time: "01:30 PM", activity: "Lunch" },
  { time: "04:30 – 06:00 PM", activity: "Ayurveda" },
  { time: "06:15 – 07:00 PM", activity: "Meditation" },
  { time: "08:00 – 09:00 PM", activity: "Dinner" },
  { time: "10:00 PM", activity: "Lights off" },
];

const retreatHighlights: Feature[] = [
  { title: "Pocket-friendly", text: "Affordable yoga retreats in Ubud, Bali.", icon: "Wallet" },
  { title: "Flexible schedule", text: "Reschedule the number of days to suit your comfort.", icon: "CalendarClock" },
  { title: "Daily yoga & meditation", text: "Asana, pranayama and meditation every day.", icon: "Flower2" },
  { title: "Plan your own tours", text: "Choose when to schedule your excursions.", icon: "Compass" },
  { title: "Slow down", text: "An ideal place to slow the pace of life.", icon: "Leaf" },
  { title: "Inner peace", text: "Strengthen yourself mentally and refresh body, mind and soul.", icon: "Heart" },
];

const retreatIncluded = [
  "Private accommodation",
  "Unlimited high-speed Wi-Fi",
  "3 nutritious vegetarian meals and teas daily",
  "24/7 filtered drinking water",
  "Free taxi pickup from the international airport",
  "Daily one-hour Ayurveda body massage",
  "One Ayurvedic treatment",
  "One sound healing session",
];

const retreatNotIncluded = [
  "Extra nights beyond the retreat dates",
  "Lunch and dinner on Sundays",
  "Extra massages beyond the complimentary ones",
  "Anything not mentioned above",
];

export const retreatPolicy = [
  "The advance booking amount is non-refundable and non-transferable.",
  "Date changes need at least 3 days' notice, subject to availability.",
  "Retreat charges are not refundable after joining the retreat.",
];

export const retreatMassages: Img[] = [
  { src: "/images/body83a8936184162348927c.webp", alt: "Full body Ayurvedic massage" },
  { src: "/images/foot15d16dbd636a2c2ddc2c.webp", alt: "Foot reflexology therapy" },
  { src: "/images/deep38acce8ccd8bafcb239b.webp", alt: "Deep tissue massage" },
  { src: "/assets/img/cream.webp", alt: "Whole body cream massage" },
];

export const retreatRoomImages: { type: string; images: Img[] }[] = [
  {
    type: "Private Deluxe Room",
    images: [1, 2, 3].map((n) => ({
      src: `/images/private-deluxe-room-0${n}.webp`,
      alt: `Private deluxe room at Bali Yoga Ashram, view ${n}`,
    })),
  },
  {
    type: "Private Villa",
    images: [1, 2, 3].map((n) => ({
      src: `/images/private-villa-0${n}.webp`,
      alt: `Private villa at Bali Yoga Ashram, view ${n}`,
    })),
  },
];

const retreatFaqs: Record<string, Faq> = {
  cost: {
    q: "How much do Bali retreats cost?",
    a: "It depends on duration, comfort and inclusions. Our 5 day retreat starts from $999 and the 7 day retreat from $1499.",
  },
  worth: {
    q: "Is a Bali retreat worth it?",
    a: "Yes, for anyone seeking relaxation, rejuvenation and self-discovery.",
  },
  included: {
    q: "What is included in a retreat?",
    a: "Yoga classes, meditation, meals, accommodation and excursions. Daily massage, an Ayurvedic treatment and sound healing are included too.",
  },
  season: {
    q: "When is the best time for a Bali retreat?",
    a: "April to October, the dry season, when the weather suits outdoor yoga.",
  },
  beginners: {
    q: "Is a retreat suitable for beginners?",
    a: "Yes. Our programs are well-structured with guidance and support, so new practitioners can start easily.",
  },
  length: {
    q: "How long should I stay?",
    a: "5 to 10 days is ideal for beginners. A longer stay allows deeper healing and learning.",
  },
  area: {
    q: "Which area is best for a retreat?",
    a: "Ubud. Its greenery and calm atmosphere are ideal for yoga, meditation and wellness.",
  },
  solo: {
    q: "Is Bali safe for solo travellers?",
    a: "Yes, Bali is relatively safe. Many solo visitors join retreats, and Ubud is especially welcoming.",
  },
  wear: {
    q: "What should I wear?",
    a: "Light, breathable yoga clothing for warm weather. Bring modest clothes for temple visits.",
  },
  culture: {
    q: "What should I know about Balinese culture?",
    a: "It is deeply spiritual, with daily offerings and ceremonies. Respect local traditions and dress modestly at temples.",
  },
  rooms: {
    q: "What are the accommodation options?",
    a: "Private deluxe rooms and private villas.",
  },
  travel: {
    q: "How do I get around Bali?",
    a: "Scooters, taxis and private drivers are common. We also arrange transport for excursions.",
  },
};

export const retreats: Retreat[] = [
  {
    slug: "5-days",
    legacyPath: "/5-days-yoga-retreat-in-bali.php",
    name: "5 Days Yoga Retreat in Bali",
    days: 5,
    priceFrom: "$999",
    tagline: "Yoga, meditation, Ayurveda and island excursions in five days.",
    intro:
      "Release stress and rejuvenate body, mind and soul in Ubud. Daily asana, pranayama, meditation and Ayurvedic therapies, plus guided excursions.",
    card: { src: "/images/5-days-yoga-retreat-in-bali.webp", alt: "5 day yoga retreat in Bali at Bali Yoga Ashram" },
    hero: retreatSlides[0],
    slides: retreatSlides,
    highlights: retreatHighlights,
    itinerary: [
      { day: "Day 1", title: "Check-in", points: ["Check-in and opening ceremony"] },
      { day: "Day 2", title: "Tour to Waterfall", points: ["Elephant Cave Temple", "Tibumana Waterfall"] },
      { day: "Day 3", title: "Tirta Empul Temple", points: ["Holy Water Temple purification with a guide"] },
      { day: "Day 4", title: "Virgin Beach / Blue Lagoon", points: ["Explore the white sand beach"] },
      { day: "Day 5", title: "Check-out", points: ["Check-out after breakfast"] },
    ],
    schedule: retreatSchedule,
    batches: [{ dates: "1st – 5th of every month", shared: "$999" }],
    rooms: [
      { type: "Private Deluxe Room", price: "$849" },
      { type: "Private Villa", price: "$1099" },
    ],
    included: retreatIncluded,
    notIncluded: retreatNotIncluded,
    faqs: [
      retreatFaqs.cost,
      retreatFaqs.included,
      retreatFaqs.beginners,
      retreatFaqs.season,
      retreatFaqs.rooms,
      retreatFaqs.wear,
      retreatFaqs.solo,
    ],
    metaTitle: "5 Days Yoga Retreat in Bali | Bali Yoga Ashram",
    metaDescription:
      "5 day yoga retreat in Ubud, Bali from $999: daily yoga, meditation, Ayurvedic massage and guided excursions.",
  },
  {
    slug: "7-days",
    legacyPath: "/7-days-yoga-retreat-in-bali.php",
    name: "7 Days Yoga Retreat in Bali",
    days: 7,
    priceFrom: "$1499",
    tagline: "A full week of yoga, detox and self-discovery in Ubud.",
    intro:
      "A week of asana, pranayama, meditation, kriyas and mindfulness. Experienced teachers guide you to de-stress, detox and build self-confidence.",
    card: { src: "/images/gallery/2025/gallery-016.webp", alt: "Student in a standing pose beside the pool, facing the rice fields" },
    hero: { src: "/images/beach-yoga-reatreat-bali-yoga-ashram.webp", alt: "Partner yoga on the beach during a Bali retreat" },
    slides: retreatSlides,
    highlights: retreatHighlights,
    itinerary: [
      { day: "Day 1", title: "Check-in", points: ["Check-in and opening ceremony"] },
      { day: "Day 2", title: "Tour to Waterfall", points: [] },
      { day: "Day 3", title: "Hindu Temple in Ubud", points: [] },
      { day: "Day 4", title: "Beach Yoga", points: [] },
      { day: "Day 5", title: "Tegalalang Rice Terrace", points: [] },
      { day: "Day 6", title: "Free Day", points: [] },
      { day: "Day 7", title: "Check-out", points: [] },
    ],
    schedule: retreatSchedule,
    batches: [{ dates: "1st – 7th of every month", shared: "$1499" }],
    rooms: [
      { type: "Private Deluxe Room", price: "$1249" },
      { type: "Private Villa", price: "$1599" },
    ],
    included: retreatIncluded,
    notIncluded: retreatNotIncluded,
    faqs: [
      retreatFaqs.cost,
      retreatFaqs.worth,
      retreatFaqs.included,
      retreatFaqs.length,
      retreatFaqs.area,
      retreatFaqs.culture,
      retreatFaqs.travel,
    ],
    metaTitle: "7 Days Yoga Retreat in Bali | Bali Yoga Ashram",
    metaDescription:
      "7 day yoga retreat in Ubud, Bali from $1499: daily yoga, meditation, Ayurvedic massage, temples, waterfalls and beach yoga.",
  },
  {
    slug: "ayurveda",
    legacyPath: "/8-days-ayurveda-course-in-bali.php",
    name: "Ayurveda Course in Bali",
    days: 8,
    priceFrom: "$199",
    tagline: "Foundations of Ayurveda, yoga's sister science.",
    intro:
      "An 8 day course on doshas, body constitution and Ayurvedic nutrition, with hands-on therapy sessions. It fits alongside your YTT schedule.",
    card: { src: "/images/ayurveda-massage.webp", alt: "Ayurvedic massage treatment at Bali Yoga Ashram" },
    hero: { src: "/assets/gallery/gallery--2.webp", alt: "Garden pool at the Bali Yoga Ashram resort in Ubud" },
    slides: [
      { src: "/images/ayurveda-massage.webp", alt: "Ayurvedic massage at Bali Yoga Ashram" },
      ...retreatMassages,
    ],
    highlights: [
      { title: "Physical vitality", text: "Boost energy and overall well-being.", icon: "Sun" },
      { title: "Mental clarity", text: "Reduce stress and improve focus.", icon: "Brain" },
      { title: "Spiritual growth", text: "Deepen awareness and inner peace.", icon: "Sparkles" },
      { title: "Hands-on therapy", text: "Practical Abhyanga, facial Marma and Vasti sessions.", icon: "HandHeart" },
    ],
    itinerary: [
      {
        day: "Days 1–8",
        title: "What you will learn",
        points: [
          "Basics of Ayurveda: elements and doshas",
          "Understanding your body constitution",
          "Ayurvedic nutrition principles",
          "Practical sessions: Abhyanga, facial Marma and Vasti",
        ],
      },
    ],
    schedule: [{ time: "10:30 – 11:30 AM (UTC+8)", activity: "Ayurveda class" }],
    batches: [{ dates: "3rd – 10th of every month" }],
    rooms: [
      { type: "Bali Yoga Ashram students", price: "$199" },
      { type: "Outside students", price: "$299" },
    ],
    included: [
      "Daily one-hour Ayurveda class",
      "Practical Abhyanga, facial Marma and Vasti sessions",
    ],
    notIncluded: ["Accommodation"],
    faqs: [
      {
        q: "Is accommodation included?",
        a: "No, accommodation is not included in the Ayurveda course fee.",
      },
      {
        q: "Will it clash with my YTT schedule?",
        a: "No. The class runs 10:30–11:30 AM and is designed to complement your YTT.",
      },
      {
        q: "How much does the course cost?",
        a: "$199 for Bali Yoga Ashram students and $299 for outside students.",
      },
      {
        q: "How do I join?",
        a: "Email baliyogaashram01@gmail.com or tell your instructor on arrival.",
      },
    ],
    metaTitle: "Ayurveda Course in Bali | Bali Yoga Ashram",
    metaDescription:
      "8 day Foundations of Ayurveda course in Ubud, Bali: doshas, nutrition and hands-on therapies. From $199.",
  },
];

/** Ayurvedic treatments offered (from the Ayurveda page). */
export const ayurvedaTreatments: { name: string; detail: string; duration: string }[] = [
  { name: "Ayurveda Consultation", detail: "Wellness consultation with an Ayurveda therapist", duration: "1 hour" },
  { name: "EFT Session", detail: "Emotional and energy healing", duration: "1 hour" },
  { name: "Nasya", detail: "Nasal treatment", duration: "45 min" },
  { name: "Karna Purana", detail: "Ear treatment", duration: "45 min" },
  { name: "Marma", detail: "Face massage", duration: "30 min" },
  { name: "Bolus Massage", detail: "Fresh herbs and medicated oils", duration: "1 hour" },
  { name: "External Vasti", detail: "Knee, low-back or neck pain relief with medicated oils", duration: "45 min" },
];

export const retreatsOverview = {
  title: "Yoga Retreats in Bali",
  intro:
    "Daily yoga, meditation, Ayurvedic massage and excursions in Ubud, the spiritual heart of Bali. For beginners to advanced practitioners.",
  highlights: retreatHighlights,
  faqs: Object.values(retreatFaqs),
};

export const getRetreat = (slug: string): Retreat | undefined => retreats.find((r) => r.slug === slug);
