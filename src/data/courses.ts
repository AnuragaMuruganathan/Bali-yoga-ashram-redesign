import type { Course, ScheduleItem } from "./types";

// Source: content-raw/*-hour*.json (scraped baliyogaashram.com course pages).
// The source schedule lists activities in order but gives no clock times, so
// `time` holds the part of day implied by the meal order.

const included = (days: number, massages = "One complimentary Balinese massage"): string[] => [
  `Shared or private room for ${days} days, attached bath and hot water`,
  "Three vegetarian meals daily (breakfast only on day off)",
  "Yoga mat, course books and course manual",
  "Yogic cleansing materials",
  "Free pickup from Ngurah Rai Airport (Denpasar)",
  massages,
  "Weekend excursion",
  "Unlimited high-speed Wi-Fi",
  "Air conditioning, TV, fridge, kettle and hairdryer in room",
  "Free shuttle from Ubud centre",
];

const notIncluded: string[] = [
  "Airfare and other travel expenses",
  "Extra nights beyond the course dates",
  "Lunch and dinner on days off",
  "Massages beyond the complimentary ones",
  "Anything not listed as included",
];

const ashtangaVinyasaDay = (afternoon: string, lateMorning: string): ScheduleItem[] => [
  { time: "Early morning", activity: "Morning bell" },
  { time: "Early morning", activity: "Ashtanga Yoga" },
  { time: "Early morning", activity: "Pranayama" },
  { time: "Morning", activity: "Breakfast" },
  { time: "Late morning", activity: lateMorning },
  { time: "Late morning", activity: "Anatomy & Alignment" },
  { time: "Late morning", activity: "Coconut break" },
  { time: "Late morning", activity: "Philosophy" },
  { time: "Midday", activity: "Lunch" },
  { time: "Afternoon", activity: "Self-practice time" },
  { time: "Afternoon", activity: afternoon },
  { time: "Evening", activity: "Meditation" },
  { time: "Evening", activity: "Dinner" },
  { time: "Night", activity: "Lights off" },
];

const yinVinyasaDay: ScheduleItem[] = [
  { time: "Early morning", activity: "Morning bell" },
  { time: "Early morning", activity: "Yin Yoga" },
  { time: "Early morning", activity: "Pranayama" },
  { time: "Morning", activity: "Breakfast" },
  { time: "Late morning", activity: "Philosophy & Sequencing" },
  { time: "Late morning", activity: "Anatomy & Alignment" },
  { time: "Midday", activity: "Lunch" },
  { time: "Afternoon", activity: "Vinyasa Flow / Yang Yoga" },
  { time: "Evening", activity: "Meditation" },
  { time: "Evening", activity: "Dinner" },
  { time: "Night", activity: "Lights off" },
];

export const courses: Course[] = [
  // ───────────────────────────── 100 HOUR ─────────────────────────────
  {
    slug: "100-hour",
    legacyPath: "/100-hour-yoga-teacher-training-in-bali.php",
    name: "100 Hour Yoga Teacher Training",
    shortName: "100 Hour YTT",
    hours: 100,
    days: 11,
    level: "Beginner",
    priceFrom: "$1249",
    priceNote: "Shared room · meals included",
    style: "Ashtanga Vinyasa & Vinyasa Flow",
    certification: "Yoga Alliance 100-hour certificate",
    tagline: "Eleven days to build a strong yoga foundation in Bali.",
    intro:
      "A beginner-friendly multi-style training in Ashtanga Vinyasa and Vinyasa Flow. It is also the first half of the 200 Hour YTT, completed in two 11-day chapters.",
    card: { src: "/images/100-hours-yoga-ttc.webp", alt: "Students practising yoga during the 100 Hour YTT in Bali" },
    hero: { src: "/images/page-100hr.webp", alt: "100 Hour Yoga Teacher Training at Bali Yoga Ashram" },
    slides: [
      { src: "/images/courses/100-hour-yttc/slider/100-hour-yoga-ttc-bali-001.webp", alt: "100 Hour YTT students in a group asana class" },
      { src: "/images/courses/100-hour-yttc/slider/100-hour-yoga-ttc-bali-002.webp", alt: "Teacher guiding a student's posture in the yoga shala" },
      { src: "/images/courses/100-hour-yttc/slider/100-hour-yoga-ttc-bali-003.webp", alt: "Morning yoga practice at Bali Yoga Ashram" },
      { src: "/images/courses/100-hour-yttc/slider/100-hour-yoga-ttc-bali-004.webp", alt: "Students holding a standing pose together" },
      { src: "/images/courses/100-hour-yttc/slider/100-hour-yoga-ttc-bali-005.webp", alt: "Breathwork and meditation session in Bali" },
      { src: "/images/courses/100-hour-yttc/slider/100-hour-yoga-ttc-bali-006.webp", alt: "100 Hour YTT group at the ashram" },
    ],
    highlights: [
      { title: "Yoga Alliance registered", text: "Earn a 100-hour certificate from a Yoga Alliance registered school.", icon: "Award" },
      { title: "Half of the 200 Hour YTT", text: "Return within one year to complete the second half and earn RYT-200.", icon: "GraduationCap" },
      { title: "Made for beginners", text: "Covers the yogic fundamentals; teaching methods follow in the second half.", icon: "Sprout" },
      { title: "11 days, monthly start", text: "Check in on the 1st, check out on the 11th of every month.", icon: "CalendarDays" },
      { title: "Free airport pickup", text: "Complimentary transfer from Ngurah Rai International Airport.", icon: "Plane" },
      { title: "Massage and excursion", text: "One Balinese massage and a weekend excursion are included.", icon: "Sparkles" },
    ],
    curriculum: [
      {
        title: "Ashtanga Vinyasa practice",
        points: ["Sun Salutation A & B", "Standing sequence postures", "Use of yoga props"],
      },
      {
        title: "Vinyasa Flow asanas",
        points: ["Pawanmuktasana series", "Standing poses and Virabhadrasana A & B", "Seated twists and forward folds", "Backbends and inversions", "Core work"],
      },
      {
        title: "Pranayama",
        points: ["Benefits and guidelines", "Clavicular, thoracic and diaphragmatic breathing", "Ujjayi, Bhastrika and Kapalbhati", "Nadi Shodhana"],
      },
      {
        title: "Yoga philosophy",
        points: ["Origins and evolution of yoga", "Nadis: Ida, Pingala and Sushumna", "The chakras", "Eight limbs of Ashtanga Yoga"],
      },
      {
        title: "Anatomy & physiology",
        points: ["Body movement and planes", "Protecting joints in asanas", "Ankle, knee, hip and spine", "Food and the digestive system"],
      },
      {
        title: "Cleansing & mantra",
        points: ["Jala neti and eye cleansing", "Kapalbhati for the lungs", "Guru stotram and Upanishad mantras", "Ashtanga closing mantra"],
      },
    ],
    schedule: ashtangaVinyasaDay("Vinyasa Flow", "Self-study & discussion"),
    batches: [
      { dates: "01 Nov – 11 Nov 2026", shared: "$1249", status: "6 seats left" },
      { dates: "01 Dec – 11 Dec 2026", shared: "$1249", status: "5 seats left" },
      { dates: "01 Jan – 11 Jan 2027", shared: "$1349", status: "7 seats left" },
      { dates: "01 Feb – 11 Feb 2027", shared: "$1349", status: "9 seats left" },
      { dates: "01 Mar – 11 Mar 2027", shared: "$1349", status: "Available" },
      { dates: "01 Apr – 11 Apr 2027", shared: "$1349", status: "Available" },
      { dates: "01 May – 11 May 2027", shared: "$1349", status: "Available" },
      { dates: "01 Jun – 11 Jun 2027", shared: "$1349", status: "9 seats left" },
      { dates: "01 Jul – 11 Jul 2027", shared: "$1349", status: "Available" },
      { dates: "01 Aug – 11 Aug 2027", shared: "$1349", status: "Available" },
      { dates: "01 Sep – 11 Sep 2027", shared: "$1349", status: "Available" },
      { dates: "01 Oct – 11 Oct 2027", shared: "$1349", status: "Available" },
    ],
    rooms: [
      { type: "Double occupancy", price: "$1249" },
      { type: "Single occupancy", price: "$1549" },
    ],
    included: included(11),
    notIncluded,
    eligibility: ["Open to beginners", "No prior teaching experience needed"],
    faqs: [
      { q: "What is the significance of the 100 Hour YTT?", a: "It covers the yogic fundamentals in 11 days. It also forms the first half of our 200 Hour YTT." },
      { q: "Can I complete the 200 Hour YTT later?", a: "Yes. Within one year, return to Bali Yoga Ashram or our sister school in Rishikesh to finish the second half." },
      { q: "Will I be certified?", a: "You receive a 100-hour certificate. Completing the second half earns Yoga Alliance RYT-200 certification." },
      { q: "Is this course suitable for beginners?", a: "Yes. The course is designed for beginners and focuses on the basic fundamentals of yoga." },
      { q: "Which yoga styles are taught?", a: "Ashtanga Vinyasa and Vinyasa Flow, plus pranayama, philosophy, anatomy and yogic cleansing." },
      { q: "When does the course start?", a: "Check in on the 1st and check out on the 11th of every month." },
      { q: "How much does it cost?", a: "From $1249 in a double room and $1549 in a single room, including meals and accommodation." },
      { q: "Is the advance deposit refundable?", a: "No. The deposit is non-refundable and non-transferable; changing your course month needs 10 days' notice." },
    ],
    metaTitle: "100 Hour Yoga Teacher Training in Bali | Bali Yoga Ashram",
    metaDescription:
      "11-day beginner 100 Hour Yoga Teacher Training in Bali. Ashtanga Vinyasa and Vinyasa Flow, meals and stay included. From $1249.",
  },

  // ───────────────────────────── 200 HOUR ─────────────────────────────
  {
    slug: "200-hour",
    legacyPath: "/200-hour-yoga-teacher-training-in-bali.php",
    name: "200 Hour Yoga Teacher Training",
    shortName: "200 Hour YTT",
    hours: 200,
    days: 21,
    level: "Beginner to Intermediate",
    priceFrom: "$1899",
    priceNote: "Shared room · meals included",
    style: "Ashtanga Vinyasa & Vinyasa Flow",
    certification: "Yoga Alliance RYT-200",
    tagline: "Become a certified yoga teacher in 21 days in Bali.",
    intro:
      "A multi-style training in traditional Ashtanga Vinyasa and Vinyasa Flow, registered with Yoga Alliance USA. It is the first-level certification to teach yoga anywhere in the world.",
    card: { src: "/images/200-hours-yoga-ttc.webp", alt: "Students practising during the 200 Hour YTT in Bali" },
    hero: { src: "/images/page-200hr.webp", alt: "200 Hour Yoga Teacher Training at Bali Yoga Ashram" },
    slides: [
      { src: "/images/courses/200-hour-yttc/slider/200-hour-yoga-ttc-bali-001.webp", alt: "200 Hour YTT group class in the yoga shala" },
      { src: "/images/courses/200-hour-yttc/slider/200-hour-yoga-ttc-bali-002.webp", alt: "Teacher adjusting a student's alignment" },
      { src: "/images/courses/200-hour-yttc/slider/200-hour-yoga-ttc-bali-003.webp", alt: "Students in a Vinyasa Flow sequence" },
      { src: "/images/courses/200-hour-yttc/slider/200-hour-yoga-ttc-bali-004.webp", alt: "Ashtanga practice at Bali Yoga Ashram" },
      { src: "/images/courses/200-hour-yttc/slider/200-hour-yoga-ttc-bali-005.webp", alt: "Meditation session during teacher training" },
      { src: "/images/courses/200-hour-yttc/slider/200-hour-yoga-ttc-bali-006.webp", alt: "200 Hour YTT graduates in Bali" },
    ],
    highlights: [
      { title: "Yoga Alliance RYT-200", text: "Certification recognised worldwide, from a registered yoga school.", icon: "Award" },
      { title: "Two core styles", text: "Ashtanga primary series and Vinyasa Flow, taught step by step.", icon: "Flower2" },
      { title: "Teaching methodology", text: "Sequencing, cueing, hands-on adjustments and class planning.", icon: "GraduationCap" },
      { title: "Extra classes included", text: "Sound healing, kirtan, beach, acro, yin, partner and Ayurveda classes.", icon: "Sparkles" },
      { title: "Monthly start dates", text: "Check in on the 1st, check out on the 21st of each month.", icon: "CalendarDays" },
      { title: "Free airport pickup", text: "Complimentary transfer from Ngurah Rai International Airport.", icon: "Plane" },
    ],
    curriculum: [
      {
        title: "Ashtanga primary series",
        points: ["Week 1: Sun Salutation A & B", "Week 2: standing sequence and props", "Week 3: seated and finishing postures", "Week 4: Mysore style and teaching practice"],
      },
      {
        title: "Vinyasa Flow asanas",
        points: ["Standing and balancing poses", "Backbends and forward folds", "Arm balances such as Bakasana", "Inversions: Sirsasana, Sarvangasana", "Sequencing a flow"],
      },
      {
        title: "Pranayama, bandhas & mudras",
        points: ["Ujjayi, Bhastrika, Kapalbhati, Nadi Shodhana", "Bhramari, Sheetali and Sheetkari", "Mula, Uddiyana and Jalandhara bandha", "Jnana, Chin and Shambhavi mudra"],
      },
      {
        title: "Yoga philosophy",
        points: ["Yoga Sutras of Patanjali", "Eight limbs of Ashtanga Yoga", "Chakras, nadis and pancha vayus", "Panchakoshas and the three gunas"],
      },
      {
        title: "Anatomy & physiology",
        points: ["Joints and safe movement in asanas", "Spine, hip, knee and shoulder", "Breathing mechanism", "Respiratory and nervous systems"],
      },
      {
        title: "Teaching methodology",
        points: ["How to sequence a class", "Cueing for different levels", "Verbal and hands-on adjustments", "Use of voice and time management"],
      },
      {
        title: "Meditation & cleansing",
        points: ["Om, mantra and Trataka meditation", "Ajapa japa and Antar mouna", "Rubber neti and kunjal", "Eye cleansing"],
      },
    ],
    schedule: ashtangaVinyasaDay("Vinyasa Flow / Teaching Methodology", "Self-study & discussion"),
    batches: [
      { dates: "01 Nov – 21 Nov 2026", shared: "$1899", status: "5 seats left" },
      { dates: "01 Dec – 21 Dec 2026", shared: "$1899", status: "6 seats left" },
      { dates: "06 Jan – 26 Jan 2027", shared: "$1999", status: "8 seats left" },
      { dates: "01 Feb – 21 Feb 2027", shared: "$1999", status: "6 seats left" },
      { dates: "01 Mar – 21 Mar 2027", shared: "$1999", status: "Available" },
      { dates: "01 Apr – 21 Apr 2027", shared: "$1999", status: "Available" },
      { dates: "01 May – 21 May 2027", shared: "$1999", status: "Available" },
      { dates: "06 Jun – 26 Jun 2027", shared: "$1999", status: "6 seats left" },
      { dates: "01 Jul – 21 Jul 2027", shared: "$1999", status: "Available" },
      { dates: "01 Aug – 21 Aug 2027", shared: "$1999", status: "Available" },
      { dates: "01 Sep – 21 Sep 2027", shared: "$1999", status: "Available" },
      { dates: "01 Oct – 21 Oct 2027", shared: "$1999", status: "Available" },
    ],
    rooms: [
      { type: "Double occupancy", price: "$1899" },
      { type: "Single occupancy", price: "$2449" },
    ],
    included: included(21),
    notIncluded,
    eligibility: ["Beginners and experienced practitioners welcome", "No prior teaching experience needed"],
    faqs: [
      { q: "What is the 200 Hour YTT in Bali?", a: "A 21-day multi-style training in Ashtanga Vinyasa and Vinyasa Flow. Graduates can register with Yoga Alliance as RYT-200." },
      { q: "Can a beginner join?", a: "Yes. The course suits beginners to intermediate practitioners and builds from the fundamentals." },
      { q: "How long is the training?", a: "21 days. Check in is the 1st of the month at 12:00 PM, with the opening ceremony at 4:00 PM." },
      { q: "When is certification and check-out?", a: "The certification ceremony is at 7:00 AM on the 21st. Check-out is at 12:00 PM the same day." },
      { q: "How are students evaluated?", a: "Through a written test, an asana practical test, attendance, performance and behaviour." },
      { q: "What does it cost?", a: "From $1899 in a double room and $2449 in a single room, including meals and accommodation." },
      { q: "What should I bring?", a: "Comfortable yoga clothes, a white outfit for the ceremony, a bath towel and any personal medicines. Mats and course material are provided." },
      { q: "Is the deposit refundable?", a: "No. The deposit is non-refundable and non-transferable; changing your course month needs 10 days' notice." },
    ],
    metaTitle: "200 Hour Yoga Teacher Training in Bali | Bali Yoga Ashram",
    metaDescription:
      "21-day Yoga Alliance RYT-200 teacher training in Bali. Ashtanga Vinyasa and Vinyasa Flow, meals, stay and airport pickup included. From $1899.",
  },

  // ─────────────────────── 200 HOUR YIN + VINYASA ───────────────────────
  {
    slug: "200-hour-yin-vinyasa",
    legacyPath: "/200-hour-yin-yoga-and-vinyasa-flow-teacher-training-in-bali.php",
    name: "200 Hour Yin Yoga & Vinyasa Flow Teacher Training",
    shortName: "200 Hour Yin + Vinyasa",
    hours: 200,
    days: 21,
    level: "Beginner to Intermediate",
    priceFrom: "$1999",
    priceNote: "Shared room · meals included",
    style: "Yin Yoga & Vinyasa Flow",
    certification: "Yoga Alliance RYT-200",
    tagline: "Balance strength and stillness with Yin and Vinyasa.",
    intro:
      "A multi-style training that pairs dynamic Vinyasa Flow (yang) with slow, deep Yin Yoga every day. Learn the practice, the science and how to sequence safe classes.",
    card: { src: "/images/200-hour-yin-and-vinyasa-flow-course-in-bali-01.webp", alt: "Yin Yoga and Vinyasa Flow teacher training in Bali" },
    hero: {
      src: "/images/courses/yin-vinyasa-flow/200-hour-yin-yoga-and-vinyasa-flow-teacher-training.webp",
      alt: "200 Hour Yin Yoga and Vinyasa Flow Teacher Training at Bali Yoga Ashram",
    },
    slides: [
      { src: "/images/courses/yin-vinyasa-flow/slider/yin-vinyasa-flow-002.webp", alt: "Students holding a supported Yin Yoga pose" },
      { src: "/images/courses/yin-vinyasa-flow/slider/yin-vinyasa-flow-003.webp", alt: "Vinyasa Flow class in the yoga shala" },
      { src: "/images/courses/yin-vinyasa-flow/slider/yin-vinyasa-flow-004.webp", alt: "Yin Yoga practice with bolsters and blocks" },
      { src: "/images/courses/yin-vinyasa-flow/slider/yin-vinyasa-flow-005.webp", alt: "Teacher guiding a Vinyasa sequence" },
      { src: "/images/courses/yin-vinyasa-flow/slider/yin-vinyasa-flow-006.webp", alt: "Group meditation during Yin and Vinyasa training" },
      { src: "/images/courses/yin-vinyasa-flow/slider/yin-vinyasa-flow-007.webp", alt: "Yin and Vinyasa trainees at Bali Yoga Ashram" },
    ],
    highlights: [
      { title: "Yoga Alliance RYT-200", text: "Internationally recognised certification from a registered yoga school.", icon: "Award" },
      { title: "Yin and Yang daily", text: "Vinyasa builds strength; Yin releases ligaments, joints and fascia.", icon: "Moon" },
      { title: "Meridian theory", text: "Taoist philosophy, Chinese medicine and meridian-based Yin sequencing.", icon: "Route" },
      { title: "Props and modifications", text: "Use bolsters, blocks, blankets and straps for safe practice.", icon: "Hand" },
      { title: "Two Balinese massages", text: "Two complimentary massages plus a weekend excursion.", icon: "Sparkles" },
      { title: "Free airport pickup", text: "Complimentary transfer from Ngurah Rai International Airport.", icon: "Plane" },
    ],
    curriculum: [
      {
        title: "Vinyasa Flow sequences",
        points: ["Surya and Chandra Namaskar", "Standing and balancing sequence", "Core and arm balances", "Hip openers and inversions", "Cool-down sequence"],
      },
      {
        title: "Yin Yoga postures",
        points: ["Hip openers: Butterfly, Shoelace, Dragon", "Forward folds: Caterpillar, Snail", "Backbends: Sphinx, Seal, Saddle", "Twists and Banana pose", "Props: bolster, block, blanket, strap"],
      },
      {
        title: "Meridian theory",
        points: ["Main meridian lines", "Meridian pathways", "Emotional connections", "Meridian-based Yin sequencing"],
      },
      {
        title: "Yin & yoga philosophy",
        points: ["Taoist philosophy and history of Yin", "Traditional Chinese medicine and Qi", "Yoga Sutras of Patanjali", "Chakras, nadis and the three gunas"],
      },
      {
        title: "Anatomy & physiology",
        points: ["Joints and safe movement", "Spine, hip, knee and shoulder", "Breathing mechanism", "Respiratory and nervous systems"],
      },
      {
        title: "Pranayama & meditation",
        points: ["Ujjayi, Bhastrika, Nadi Shodhana", "Bandhas and mudras", "Mantra, Trataka and Antar mouna", "Yogic cleansing practices"],
      },
      {
        title: "Teaching methodology",
        points: ["How to sequence a class", "Cueing for different levels", "Verbal and hands-on adjustments", "Class preparation and planning"],
      },
    ],
    schedule: yinVinyasaDay,
    batches: [
      { dates: "01 Nov – 21 Nov 2026", shared: "$1999", status: "4 seats left" },
      { dates: "06 Jan – 26 Jan 2027", shared: "$2099", status: "7 seats left" },
      { dates: "01 Feb – 21 Feb 2027", shared: "$2099", status: "6 seats left" },
      { dates: "01 Mar – 21 Mar 2027", shared: "$2099", status: "Available" },
      { dates: "01 Apr – 21 Apr 2027", shared: "$2099", status: "Available" },
      { dates: "01 May – 21 May 2027", shared: "$2099", status: "Available" },
      { dates: "06 Jun – 26 Jun 2027", shared: "$2099", status: "6 seats left" },
      { dates: "01 Jul – 21 Jul 2027", shared: "$2099", status: "Available" },
      { dates: "01 Aug – 21 Aug 2027", shared: "$2099", status: "Available" },
      { dates: "01 Sep – 21 Sep 2027", shared: "$2099", status: "Available" },
      { dates: "01 Oct – 21 Oct 2027", shared: "$2099", status: "Available" },
    ],
    rooms: [
      { type: "Double occupancy", price: "$1999" },
      { type: "Single occupancy", price: "$2549" },
    ],
    included: included(21, "Two complimentary Balinese massages"),
    notIncluded,
    eligibility: ["Beginner to intermediate practitioners", "No prior teaching experience needed"],
    faqs: [
      { q: "Which yoga styles are covered?", a: "Yin Yoga and Vinyasa Flow, with pranayama, meditation, philosophy, anatomy and teaching methodology." },
      { q: "Can a beginner do this course?", a: "Yes. The course is designed for beginner to intermediate practitioners." },
      { q: "What is Yin Yoga?", a: "A slow practice rooted in Taoist tradition, holding poses for 4–6 minutes. It releases tension in ligaments, joints and fascia." },
      { q: "How does it differ from the Ashtanga Vinyasa YTT?", a: "It replaces Ashtanga with daily Yin Yoga, balancing strengthening Vinyasa with deep, passive stretching." },
      { q: "Is teaching practice included?", a: "Yes. You learn to sequence classes, cue, adjust and use props safely." },
      { q: "Is the certification internationally recognised?", a: "Yes. Graduates can register with Yoga Alliance USA as RYT-200." },
      { q: "When does the course run?", a: "Check in on the 1st at 12:00 PM; certification is at 7:00 AM and check-out at 12:00 PM on the 21st." },
      { q: "What does it cost?", a: "From $1999 in a double room and $2549 in a single room, including meals and accommodation." },
    ],
    metaTitle: "200 Hour Yin Yoga & Vinyasa Flow Teacher Training in Bali",
    metaDescription:
      "21-day Yin Yoga and Vinyasa Flow teacher training in Bali, Yoga Alliance RYT-200. Meridian theory, sequencing and props. From $1999.",
  },

  // ───────────────────────────── 300 HOUR ─────────────────────────────
  {
    slug: "300-hour",
    legacyPath: "/300-hour-yoga-teacher-training-in-bali.php",
    name: "300 Hour Yoga Teacher Training",
    shortName: "300 Hour YTT",
    hours: 300,
    days: 25,
    level: "Intermediate to Advanced",
    priceFrom: "$2549",
    priceNote: "Shared room · meals included",
    style: "Ashtanga Vinyasa & Vinyasa Flow",
    certification: "Yoga Alliance RYT-300",
    tagline: "Pick up where your 200 hour training left off.",
    intro:
      "An advanced training for graduates of any 200 Hour YTT, covering the Ashtanga intermediate series and advanced Vinyasa Flow. Go deeper into pranayama, therapeutic yoga, anatomy and sequencing.",
    card: { src: "/images/300-hours-yoga-ttc.webp", alt: "Advanced practice during the 300 Hour YTT in Bali" },
    hero: { src: "/images/page-300hr.webp", alt: "300 Hour Yoga Teacher Training at Bali Yoga Ashram" },
    slides: [
      { src: "/images/courses/300-hour-yttc/slider/300-hour-yoga-ttc-bali-001.webp", alt: "300 Hour YTT students in an advanced asana class" },
      { src: "/images/courses/300-hour-yttc/slider/300-hour-yoga-ttc-bali-002.webp", alt: "Teacher demonstrating an advanced posture" },
      { src: "/images/courses/300-hour-yttc/slider/300-hour-yoga-ttc-bali-003.webp", alt: "Ashtanga intermediate series practice" },
      { src: "/images/courses/300-hour-yttc/slider/300-hour-yoga-ttc-bali-004.webp", alt: "Students in a Vinyasa Flow sequence" },
      { src: "/images/courses/300-hour-yttc/slider/300-hour-yoga-ttc-bali-005.webp", alt: "Pranayama and meditation session in Bali" },
      { src: "/images/courses/300-hour-yttc/slider/300-hour-yoga-ttc-bali-006.webp", alt: "300 Hour YTT group at Bali Yoga Ashram" },
    ],
    highlights: [
      { title: "Yoga Alliance certified", text: "Advanced certification recognised and valid worldwide.", icon: "Award" },
      { title: "Alumni gift: $200 off", text: "Our 200 Hour graduates save USD 200 on 2026 batches.", icon: "Gift" },
      { title: "Ashtanga intermediate series", text: "Two weeks of primary series, then two weeks of Nadi Shodhana.", icon: "Mountain" },
      { title: "Advanced Vinyasa Flow", text: "Ladder, mandala, peak-pose and inversion flows.", icon: "Wind" },
      { title: "Therapeutic yoga", text: "Shatkarma, Tridosha, Yoga Nidra and yoga for common conditions.", icon: "HeartPulse" },
      { title: "Free airport pickup", text: "Complimentary transfer from Ngurah Rai International Airport.", icon: "Plane" },
    ],
    curriculum: [
      {
        title: "Ashtanga Vinyasa",
        points: ["Weeks 1–2: primary series, led and Mysore", "Weeks 3–4: intermediate series (Nadi Shodhana)", "Modifications by student level"],
      },
      {
        title: "Mastering Vinyasa Flow",
        points: ["Beginner and intermediate flows", "Ladder and mandala flows", "Peak pose flow", "Inversion flow"],
      },
      {
        title: "Therapeutic yoga",
        points: ["Therapeutic effects of shatkarma", "Tridosha and food habits", "Yoga for diabetes, hypertension and arthritis", "Yoga Nidra"],
      },
      {
        title: "Advanced pranayama & bandhas",
        points: ["The pranic body and five koshas", "Pancha prana", "Surya Bheda with ratio", "Co-activation of bandhas"],
      },
      {
        title: "Applied anatomy",
        points: ["Skeletal and muscular systems", "Joint mobility and its limits", "Flexibility versus strength", "Diet for a yogic body"],
      },
      {
        title: "Yogic cleansing",
        points: ["Jala neti and rubber neti", "Agnisar and Nauli kriya", "Kunjal", "Shankha prakshalana"],
      },
      {
        title: "Philosophy & meditation",
        points: ["Yoga Sutras, chapters 1 and 2", "Meditation and brain waves", "Trataka and Japa meditation", "Antar mouna and Nada meditation"],
      },
      {
        title: "Teaching & adjustments",
        points: ["Intermediate series alignment", "Advanced sequencing", "Cueing different levels", "Hands-on adjustments"],
      },
    ],
    schedule: ashtangaVinyasaDay("Vinyasa Flow", "Teaching Methodology"),
    batches: [
      { dates: "01 Dec – 25 Dec 2026", shared: "$2549", status: "6 seats left" },
      { dates: "01 Feb – 25 Feb 2027", shared: "$2649", status: "7 seats left" },
      { dates: "01 Mar – 25 Mar 2027", shared: "$2649", status: "Available" },
      { dates: "01 Apr – 25 Apr 2027", shared: "$2649", status: "Available" },
      { dates: "01 Jul – 25 Jul 2027", shared: "$2649", status: "Available" },
      { dates: "01 Aug – 25 Aug 2027", shared: "$2649", status: "Available" },
      { dates: "01 Sep – 25 Sep 2027", shared: "$2649", status: "Available" },
      { dates: "01 Oct – 25 Oct 2027", shared: "$2649", status: "Available" },
    ],
    rooms: [
      { type: "Double occupancy", price: "$2549" },
      { type: "Single occupancy", price: "$2899" },
    ],
    included: included(25),
    notIncluded,
    eligibility: ["Completed a 200 Hour YTT", "200 hour certificates from other schools accepted"],
    faqs: [
      { q: "How long does the 300 Hour YTT take?", a: "25 days. Check in on the 1st and check out on the 25th of the month." },
      { q: "What is the difference between 200 and 300 hour training?", a: "The 300 Hour picks up where the 200 Hour ends, with the Ashtanga intermediate series, advanced flows and therapeutic yoga." },
      { q: "Do I need a 200 hour certificate?", a: "Yes. Graduates of a 200 Hour YTT from any school are welcome." },
      { q: "Is there an alumni discount?", a: "Yes. Bali Yoga Ashram 200 Hour graduates get USD 200 off 2026 batches." },
      { q: "Is the certification recognised worldwide?", a: "Yes. The course is certified by Yoga Alliance and valid globally." },
      { q: "What does it cost?", a: "From $2549 in a double room and $2899 in a single room, including meals and accommodation." },
      { q: "Can I talk to a teacher before booking?", a: "Yes. You can schedule a one-to-one WhatsApp call with our lead teacher." },
      { q: "Is the deposit refundable?", a: "No. The deposit is non-refundable and non-transferable; changing your course month needs 10 days' notice." },
    ],
    metaTitle: "300 Hour Yoga Teacher Training in Bali | Bali Yoga Ashram",
    metaDescription:
      "25-day advanced 300 Hour Yoga Teacher Training in Bali. Ashtanga intermediate series, advanced Vinyasa and therapeutic yoga. From $2549.",
  },

  // ───────────────────────────── 500 HOUR ─────────────────────────────
  {
    slug: "500-hour",
    legacyPath: "/500-hour-yoga-teacher-training-in-bali.php",
    name: "500 Hour Yoga Teacher Training",
    shortName: "500 Hour YTT",
    hours: 500,
    days: 46,
    level: "Beginner to Advanced",
    priceFrom: "$4499",
    priceNote: "Shared room · meals included",
    style: "Yin, Ashtanga & Vinyasa Flow",
    certification: "Yoga Alliance RYT-500",
    tagline: "The complete journey from student to yoga master.",
    intro:
      "Our 200 Hour Yin + Vinyasa and 300 Hour Ashtanga + Vinyasa trainings, taken back to back. Between the two parts you get 6–7 free days with stay and meals at no extra cost.",
    card: { src: "/images/500-hours-yoga-ttc.webp", alt: "Students in the 500 Hour YTT at Bali Yoga Ashram" },
    hero: { src: "/images/page-500hr.webp", alt: "500 Hour Yoga Teacher Training at Bali Yoga Ashram" },
    slides: [
      { src: "/images/courses/500-hour-yttc/slider/500-hour-yoga-ttc-bali-001.webp", alt: "500 Hour YTT students in a group practice" },
      { src: "/images/courses/500-hour-yttc/slider/500-hour-yoga-ttc-bali-002.webp", alt: "Teacher refining a student's advanced pose" },
      { src: "/images/courses/500-hour-yttc/slider/500-hour-yoga-ttc-bali-003.webp", alt: "Yin Yoga session with props" },
      { src: "/images/courses/500-hour-yttc/slider/500-hour-yoga-ttc-bali-004.webp", alt: "Ashtanga practice in the yoga shala" },
      { src: "/images/courses/500-hour-yttc/slider/500-hour-yoga-ttc-bali-005.webp", alt: "Meditation during the 500 Hour training" },
      { src: "/images/courses/100-hour-yttc/slider/100-hour-yoga-ttc-bali-004.webp", alt: "500 Hour YTT group at Bali Yoga Ashram" },
    ],
    highlights: [
      { title: "Yoga Alliance RYT-500", text: "The highest Yoga Alliance teaching credential, recognised worldwide.", icon: "Award" },
      { title: "Two trainings in one", text: "200 Hour Yin + Vinyasa, then 300 Hour Ashtanga + Vinyasa.", icon: "GraduationCap" },
      { title: "Free days between parts", text: "6–7 days off with accommodation and food at no charge.", icon: "Sun" },
      { title: "Three yoga styles", text: "Yin Yoga, Ashtanga Vinyasa and Vinyasa Flow.", icon: "Flower2" },
      { title: "Therapeutic yoga", text: "Shatkarma, Tridosha, Yoga Nidra and yoga for common conditions.", icon: "HeartPulse" },
      { title: "Free airport pickup", text: "Complimentary transfer from Ngurah Rai International Airport.", icon: "Plane" },
    ],
    curriculum: [
      {
        title: "Part 1: Yin & Vinyasa",
        points: ["Vinyasa Flow sequences", "Yin hip openers, folds and backbends", "Props and modifications", "Meridian-based Yin sequencing"],
      },
      {
        title: "Part 2: Ashtanga & Vinyasa",
        points: ["Ashtanga primary series, led and Mysore", "Ashtanga intermediate series", "Ladder, mandala and peak-pose flows", "Inversion flow"],
      },
      {
        title: "Philosophy",
        points: ["Taoist philosophy and Qi", "Yoga Sutras of Patanjali", "Chakras, nadis and koshas", "Eight limbs of yoga"],
      },
      {
        title: "Anatomy & therapy",
        points: ["Joints, spine and muscles", "Respiratory and nervous systems", "Tridosha and food habits", "Yoga for diabetes, hypertension and arthritis"],
      },
      {
        title: "Pranayama, bandhas & mudras",
        points: ["Ujjayi, Bhastrika, Nadi Shodhana", "Surya Bheda with ratio", "Bandha co-activation", "Pancha prana and tattva mudras"],
      },
      {
        title: "Cleansing & meditation",
        points: ["Neti, Kunjal and Nauli kriya", "Shankha prakshalana", "Trataka and mantra meditation", "Antar mouna and Nada meditation"],
      },
      {
        title: "Teaching methodology",
        points: ["Sequencing for all levels", "Cueing and use of voice", "Verbal and hands-on adjustments", "Class planning and preparation"],
      },
    ],
    schedule: [
      ...yinVinyasaDay.map((s) => ({ time: `Part 1 · ${s.time}`, activity: s.activity })),
      ...ashtangaVinyasaDay("Vinyasa Flow", "Teaching Methodology").map((s) => ({ time: `Part 2 · ${s.time}`, activity: s.activity })),
    ],
    batches: [
      { dates: "01 Nov – 25 Dec 2026", shared: "$4499", status: "5 seats left" },
      { dates: "01 Jan – 25 Feb 2027", shared: "$4599", status: "8 seats left" },
      { dates: "01 Feb – 25 Mar 2027", shared: "$4599", status: "6 seats left" },
      { dates: "01 Mar – 25 Apr 2027", shared: "$4599", status: "Available" },
      { dates: "01 Apr – 25 May 2027", shared: "$4599", status: "Available" },
      { dates: "01 Jun – 25 Jul 2027", shared: "$4599", status: "6 seats left" },
      { dates: "01 Jul – 25 Aug 2027", shared: "$4599", status: "Available" },
      { dates: "01 Aug – 25 Sep 2027", shared: "$4599", status: "Available" },
      { dates: "01 Sep – 25 Oct 2027", shared: "$4599", status: "Available" },
      { dates: "01 Oct – 25 Nov 2027", shared: "$4599", status: "Available" },
    ],
    rooms: [
      { type: "Double occupancy", price: "$4499" },
      { type: "Single occupancy", price: "$5449" },
    ],
    included: included(46),
    notIncluded,
    eligibility: ["Beginner to advanced practitioners", "Commitment to the full two-part programme"],
    faqs: [
      { q: "How do I get RYT-500?", a: "Complete the 200 Hour and 300 Hour parts of this course. You can then register with Yoga Alliance as RYT-500." },
      { q: "What is the difference between 200, 300 and 500 hour training?", a: "The 500 Hour combines both: a 200 Hour Yin + Vinyasa training followed by a 300 Hour Ashtanga + Vinyasa training." },
      { q: "How long is the course?", a: "46 days of training. Check in on the 1st and check out on the 25th of the following month." },
      { q: "Is there a break between the two parts?", a: "Yes, 6–7 free days. Accommodation and food are not charged during the break." },
      { q: "Which styles are taught?", a: "Yin Yoga, Ashtanga Vinyasa and Vinyasa Flow, with pranayama, meditation, philosophy and anatomy." },
      { q: "What does it cost?", a: "From $4499 in a double room and $5449 in a single room, including meals and accommodation." },
      { q: "Is the deposit refundable?", a: "No. The deposit is non-refundable and non-transferable; changing your course month needs 10 days' notice." },
    ],
    metaTitle: "500 Hour Yoga Teacher Training in Bali | Bali Yoga Ashram",
    metaDescription:
      "46-day Yoga Alliance RYT-500 training in Bali combining Yin, Ashtanga and Vinyasa Flow. Meals, stay and airport pickup included. From $4499.",
  },
];

export const getCourse = (slug: string) => courses.find((c) => c.slug === slug);
