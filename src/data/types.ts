// Shared content shapes. Copy rule: short lines only — titles ≤ 8 words, `text` ≤ ~22 words.

export type Img = { src: string; alt: string };

export type Feature = { title: string; text?: string; icon?: string };

export type Faq = { q: string; a: string };

export type FaqGroup = { topic: string; items: Faq[] };

export type ScheduleItem = { time: string; activity: string };

export type Batch = {
  dates: string; // e.g. "01 Nov – 21 Nov 2026"
  shared?: string; // price string e.g. "$1899"
  private?: string;
  status?: string; // e.g. "Few seats left" / "Booking open"
};

export type CurriculumModule = { title: string; points: string[] };

export type Course = {
  slug: string; // route slug under /yoga-teacher-training/
  legacyPath: string; // old .php path, for redirects
  name: string; // "200 Hour Yoga Teacher Training"
  shortName: string; // "200 Hour YTT"
  hours: number;
  days: number;
  level: string;
  priceFrom: string; // "$1899"
  priceNote?: string; // "Shared room · all inclusive"
  style: string; // "Multi-style Hatha & Ashtanga Vinyasa"
  certification: string; // "Yoga Alliance RYT-200"
  tagline: string; // one line
  intro: string; // ≤ 2 sentences
  card: Img; // homepage card image
  hero: Img;
  slides: Img[]; // course slider images
  highlights: Feature[]; // 4–8
  curriculum: CurriculumModule[]; // 4–8 modules, 3–6 points each
  schedule: ScheduleItem[];
  batches: Batch[];
  rooms?: { type: string; price: string }[];
  included: string[];
  notIncluded: string[];
  eligibility?: string[];
  faqs: Faq[]; // 5–10
  metaTitle: string;
  metaDescription: string;
};

export type Retreat = {
  slug: string; // route slug under /yoga-retreats/ ("ayurveda" lives at /ayurveda-course)
  legacyPath: string;
  name: string;
  days: number;
  priceFrom: string;
  tagline: string;
  intro: string;
  card: Img;
  hero: Img;
  slides: Img[];
  highlights: Feature[];
  itinerary: { day: string; title: string; points: string[] }[];
  schedule: ScheduleItem[];
  batches: Batch[];
  rooms?: { type: string; price: string }[];
  included: string[];
  notIncluded: string[];
  faqs: Faq[];
  metaTitle: string;
  metaDescription: string;
};

export type Teacher = { name: string; role: string; bio: string; image: Img };
