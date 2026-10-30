// About page + teachers, condensed from content-raw/about.json and teachers.json.
import type { Feature, Img, Teacher } from "./types";

export const about = {
  title: "About Bali Yoga Ashram",
  intro:
    "Our curriculum follows the proven programs of our sister school in Rishikesh, India, Vinyasa Yoga Ashram.",
  story: [
    "Rising demand for qualified yoga teachers led us to open a second school in tropical Bali.",
    "We brought knowledgeable yogis from around the globe to Ubud.",
    "Training here often feels like a beautiful vacation in paradise.",
  ],
  values: [
    {
      title: "Yoga Teacher Training",
      text: "100, 200, 300 and 500 hour courses in a calm, spiritual setting.",
      icon: "GraduationCap",
    },
    {
      title: "Yoga Retreats",
      text: "Wellness holidays to leave stress and busy work-life behind.",
      icon: "Leaf",
    },
    {
      title: "Comfortable Stay",
      text: "Single or shared rooms with housekeeping included in tuition.",
      icon: "BedDouble",
    },
    {
      title: "Nourishing Food",
      text: "On-staff chefs cook healthy vegetarian and vegan dishes.",
      icon: "Salad",
    },
  ] as Feature[],
  images: [
    { src: "/images/about-bali-yoga-school-01.webp", alt: "Bali Yoga Ashram yoga school in Ubud" },
    { src: "/images/about-bali-yoga-school-02.webp", alt: "Yoga practice at Bali Yoga Ashram" },
    { src: "/images/about-bali-yoga-school-03.webp", alt: "Students at Bali Yoga Ashram" },
    { src: "/images/about-bali-yoga-school-04.webp", alt: "Campus of Bali Yoga Ashram, Bali" },
    { src: "/images/service-1.webp", alt: "Yoga teacher training class at Bali Yoga Ashram" },
    { src: "/images/service-2.webp", alt: "Yoga retreat session at Bali Yoga Ashram" },
  ] as Img[],
  affiliations: [
    { src: "/images/rys-200.webp", alt: "Yoga Alliance Registered Yoga School RYS 200" },
    { src: "/images/rys-300.webp", alt: "Yoga Alliance Registered Yoga School RYS 300" },
  ] as Img[],
};

export const teachers: Teacher[] = [
  {
    name: "Ram Ji",
    role: "Ashtanga & Vinyasa Flow · Anatomy & Alignment",
    bio: "E-RYT 500 teacher with a Master's in Yogic Science, known for precise, alignment-focused Ashtanga and Vinyasa classes. A respected teacher from Rishikesh, India.",
    image: { src: "/images/yoga-teacher-ram-ji.webp", alt: "Ram Ji, Ashtanga and Vinyasa Flow teacher" },
  },
  {
    name: "Emilia Ji",
    role: "Vinyasa Flow & Meditation",
    bio: "E-RYT 500 teacher trained in Rishikesh, with advanced studies in Sound Healing, Yin, Aerial Yoga and Marma Therapy. Her fluid Vinyasa classes balance strength and softness.",
    image: { src: "/images/emilia-ji.webp", alt: "Emilia Ji, Vinyasa Flow and meditation teacher" },
  },
  {
    name: "Ankit Ji",
    role: "Ashtanga Flow, Hatha & Pranayama",
    bio: "E-RYT 500 teacher born in Devprayag and raised in Rishikesh, with Bachelor's and Master's degrees in Yogic Science. His classes focus on technique, breath control and discipline.",
    image: { src: "/images/ankit-ji.webp", alt: "Ankit Ji, Ashtanga Flow, Hatha and Pranayama teacher" },
  },
  {
    name: "Hannah Ji",
    role: "Yin Yoga & Pranayama",
    bio: "Yoga teacher and holistic health coach who completed her 500 hour training in Rishikesh. She teaches Yin Yoga focused on meridians and fascia, with sound healing and pranayama.",
    image: { src: "/images/hannah-ji.webp", alt: "Hannah Ji, Yin Yoga and Pranayama teacher" },
  },
  {
    name: "Divyangana Ji",
    role: "Ayurveda",
    bio: "Certified international health coach in gut and hormone health, based in Bali, blending Ayurveda with research-backed advice. Also a Hatha Yoga teacher trained at Isha Yoga Centre, India.",
    image: { src: "/images/divyangana-ji.webp", alt: "Divyangana Ji, Ayurveda teacher" },
  },
  {
    name: "Hari Dharma Bhusana",
    role: "Yoga Philosophy",
    bio: "Born in Tabanan, Bali, he began Bhakti Yoga at seven and trained at Ashram Parama Dhama from 2007. He has taught since 2022.",
    image: { src: "/images/hari-dharma-bhusana-ji.webp", alt: "Hari Dharma Bhusana, yoga philosophy teacher" },
  },
];
