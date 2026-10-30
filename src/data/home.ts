// Homepage content, condensed from content-raw/home.json.
import type { Img } from "./types";

export const hero = {
  title: "Yoga Teacher Training in Bali",
  subtitle: "Yoga Alliance certified 100, 200, 300 and 500 hour courses in Ubud.",
  slides: [
    {
      src: "/images/bali-yoga-ashram-a-teacher-training-school.webp",
      alt: "Bali Yoga Ashram yoga teacher training school in Ubud, Bali",
    },
    {
      src: "/images/bali-yoga-ashram-in-indonesia-01.webp",
      alt: "Students practicing yoga at Bali Yoga Ashram teacher training",
    },
    {
      src: "/images/beach-yoga-reatreat-bali-yoga-ashram.webp",
      alt: "Beach yoga session with Bali Yoga Ashram students",
    },
    {
      src: "/images/bali-yoga-ashram-in-indonesia-0-1.webp",
      alt: "Outdoor yoga class at Bali Yoga Ashram",
    },
    {
      src: "/images/bali-yoga-ashram-in-indonesia-02.webp",
      alt: "Morning Ashtanga practice during yoga instructor training in Bali",
    },
    {
      src: "/images/bali-yoga-ashram-in-indonesia-03.webp",
      alt: "Group yoga class in the teacher certification program in Bali",
    },
  ] as Img[],
  videoId: "miKMu5YRW3E",
};

export const intro = {
  title: "Welcome to Bali Yoga Ashram",
  text: "Authentic, accredited yoga teacher training in Ubud, surrounded by rice paddies, jungle, streams and ancient temples.",
  points: [
    "Yoga Alliance certified 100, 200, 300 and 500 hour courses",
    "Open to beginners, intermediate and advanced practitioners",
    "Asana, pranayama, meditation, philosophy and anatomy",
    "Balinese culture with rituals, prayers and ceremonies",
    "Graduates can register as yoga teachers worldwide",
  ],
  images: [
    {
      src: "/images/yoga-teacher-training-course-in-bali-12.webp",
      alt: "Students at Bali Yoga Ashram yoga teacher training course",
    },
    {
      src: "/images/bali-yoga-ashram-in-indonesia-01.webp",
      alt: "Yoga practice session at Bali Yoga Ashram in Ubud",
    },
  ] as Img[],
};

export const activities: (Img & { title: string; text: string })[] = [
  {
    title: "Sound Healing",
    text: "Singing bowls and gongs create vibrations that calm the mind and reduce stress.",
    src: "/images/sound-healing.webp",
    alt: "Sound healing session with singing bowls at Bali Yoga Ashram",
  },
  {
    title: "Acro Yoga",
    text: "A playful partner practice blending acrobatics and yoga to build strength, balance and trust.",
    src: "/images/acro-yoga.webp",
    alt: "Acro yoga partner practice at yoga teacher training in Bali",
  },
  {
    title: "Kirtan",
    text: "Joyful music and chanting that uplifts the spirit and quiets the mind.",
    src: "/images/kirtan.webp",
    alt: "Kirtan chanting session at Bali Yoga Ashram in Ubud",
  },
  {
    title: "Nature Walk",
    text: "A peaceful guided walk through natural surroundings that refreshes the senses.",
    src: "/images/nature-walk.webp",
    alt: "Nature walk through rice fields near Bali Yoga Ashram",
  },
  {
    title: "Yin Yoga",
    text: "Slow, deep stretches targeting joints and fascia for flexibility and inner calm.",
    src: "/images/courses/yin-vinyasa-flow/what-is-yin-yoga-course.webp",
    alt: "Student resting in a supported Yin yoga pose with bolster and blocks",
  },
  {
    title: "Waterfall Visit",
    text: "Enjoy flowing water, fresh air and the peaceful energy of a Bali waterfall.",
    src: "/images/waterfall-excursion-in-bali.webp",
    alt: "Yoga students on a waterfall excursion in Bali",
  },
];

export const career = {
  title: "Turn Your Practice Into a Career",
  text: "Our YTT is open to beginners, intermediate and professional practitioners. Graduate as a registered yoga teacher.",
  points: [
    "Become a Registered Yoga Teacher with Yoga Alliance",
    "Teach in studios, retreats or online worldwide",
    "Build a foundation in asana, pranayama and philosophy",
  ],
};

export const combo = {
  title: "200 Hour Yin Yoga + Vinyasa Flow",
  text: "A unique multi-style course: Vinyasa builds strength, Yin releases tension and deepens flexibility, every day.",
  images: [
    {
      src: "/images/200-hour-yin-and-vinyasa-flow-course-in-bali-02.webp",
      alt: "200 hour Yin Yoga and Vinyasa Flow teacher training in Bali",
    },
    {
      src: "/images/200-hour-yin-and-vinyasa-flow-course-in-bali-01.webp",
      alt: "Yin and Vinyasa combo course students at Bali Yoga Ashram",
    },
  ] as Img[],
  priceDouble: "$1999",
  priceSingle: "$2549",
  dates: "21 days · 1st–21st of every month",
  href: "/yoga-teacher-training/200-hour-yin-vinyasa" as const,
};

export const alumniOffer = {
  title: "Exclusive Alumni Gift 2026: $200 Off",
  text: "200 Hour YTT graduates of Bali Yoga Ashram get USD 200 off the 300 Hour YTT (2026 batches).",
  cta: "Claim alumni offer",
  href: "/yoga-teacher-training/300-hour",
};

export const comfort: { title: string; text: string; icon: string }[] = [
  {
    title: "Airport Pickup",
    text: "Complimentary pickup from Ngurah Rai International Airport to the Ashram.",
    icon: "/images/free-pickup.svg",
  },
  {
    title: "Massage",
    text: "One full body massage from our experienced therapist to help you relax.",
    icon: "/images/body-massage.svg",
  },
  {
    title: "Cooking Class",
    text: "Learn authentic Balinese cooking with exotic spices and rich flavours.",
    icon: "/images/chef.svg",
  },
  {
    title: "No Hidden Charges",
    text: "Transparent pricing covering training, meals and stay.",
    icon: "/images/no-money.svg",
  },
];

// Room types are already shown in the Rooms tab, so the list keeps the six strongest extras.
export const comfortPoints: string[] = [
  "Yogashala facing the rice paddies",
  "2 swimming pools",
  "Air-conditioned rooms",
  "Organic & vegan food",
  "24-hour filtered hot & cold water",
  "Close to a waterfall and the market",
];

export const accommodation = {
  title: "Accommodation",
  text: "Spacious, ventilated, clean rooms in a peaceful setting surrounded by green mountains and fields.",
  rooms: [
    {
      title: "Accommodation block",
      src: "/images/home/accommodation/accommodation-01.webp",
      alt: "Two-storey accommodation block in the gardens of Bali Yoga Ashram",
    },
    {
      title: "Private Standard Room",
      src: "/images/home/accommodation/private-room-01.webp",
      alt: "Private standard room at Bali Yoga Ashram in Ubud",
    },
    {
      title: "Private Standard Room",
      src: "/images/home/accommodation/shared-room-01.webp",
      alt: "Private standard room interior at Bali Yoga Ashram",
    },
    {
      title: "Private Villa",
      src: "/images/home/accommodation/shared-room-02.webp",
      alt: "Private villa interior at Bali Yoga Ashram",
    },
    {
      title: "Private Deluxe Room",
      src: "/images/home/accommodation/private-room-04.webp",
      alt: "Private deluxe room at Bali Yoga Ashram",
    },
    {
      title: "Private Villa",
      src: "/images/home/accommodation/swimming-pool-01.webp",
      alt: "Private villa with swimming pool at Bali Yoga Ashram",
    },
  ] as (Img & { title: string })[],
  facilities: [
    { src: "/images/gallery/home/7-washroom.webp", alt: "Attached bathroom in student accommodation" },
    { src: "/images/gallery/home/8-washroom-1.webp", alt: "Clean, modern washroom at Bali Yoga Ashram" },
    { src: "/images/gallery/home/9-washroom-2.webp", alt: "Bathroom with hot and cold water" },
    { src: "/images/gallery/home/10-washroom-3.webp", alt: "Student bathroom facilities" },
    { src: "/images/gallery/home/11-yoga-hall.webp", alt: "Yoga hall facing the rice paddies in Ubud" },
    { src: "/images/gallery/home/11-yoga-hall-1.webp", alt: "Bamboo yoga shala facing the forest" },
    { src: "/images/gallery/home/12-dinning-area.webp", alt: "Dining area serving vegan and organic meals" },
    { src: "/images/gallery/home/13-surroundings.webp", alt: "Lush green surroundings of Bali Yoga Ashram" },
    { src: "/images/gallery/home/14-surroundings.webp", alt: "Rice paddy views near the ashram" },
    { src: "/images/gallery/home/15-surroundings.webp", alt: "Natural landscape around Bali Yoga Ashram" },
    { src: "/images/gallery/home/16-surroundings.webp", alt: "Tropical nature around the ashram" },
    { src: "/images/gallery/home/17-surroundings.webp", alt: "Peaceful greenery around the yoga school" },
    { src: "/images/home/accommodation/swimming-pool-01.webp", alt: "Swimming pool at Bali Yoga Ashram" },
  ] as Img[],
};

export const food = {
  title: "Yogic Food",
  text: "Nutritious vegan and gluten-free meals, based on Ayurveda, to support flexibility, stamina and awareness.",
  images: [
    { src: "/images/slideshow/food/food-bali-001.webp", alt: "Healthy vegan yoga meal at Bali Yoga Ashram" },
    { src: "/images/slideshow/food/food-bali-002.webp", alt: "Nutritious vegetarian food at yoga teacher training" },
    { src: "/images/slideshow/food/food-bali-003.webp", alt: "Organic gluten-free meal in the dining hall" },
    { src: "/images/slideshow/food/food-bali-004.webp", alt: "Yogic breakfast at Bali Yoga Ashram" },
    { src: "/images/slideshow/food/food-bali-005.webp", alt: "Fresh vegan lunch at Bali Yoga Ashram" },
    { src: "/images/slideshow/food/food-bali-006.webp", alt: "Balinese organic food for yoga students" },
    { src: "/images/slideshow/food/food-bali-007.webp", alt: "Wholesome vegetarian dinner in Ubud" },
    { src: "/images/slideshow/food/food-bali-008.webp", alt: "Sattvic food platter at the yoga school" },
    { src: "/images/slideshow/food/food-bali-009.webp", alt: "Daily healthy meals included in training" },
    { src: "/images/slideshow/food/food-bali-010.webp", alt: "Gluten-free vegan meal options" },
  ] as Img[],
};

const campusAlts = [
  "Bali Yoga Ashram campus in Ubud",
  "Outdoor campus of Bali Yoga Ashram",
  "Students in training at the ashram",
  "Group practice at Bali Yoga Ashram",
  "Morning practice at the ashram",
  "Certification ceremony at the ashram",
  "Yoga instructor certification in Ubud",
  "Teacher leading a class at the ashram",
  "Ashtanga class at Bali Yoga Ashram",
  "Outdoor Vinyasa flow session",
  "Students practicing asanas",
  "Senior teacher demonstrating a pose",
  "Students receiving Yoga Alliance certificates",
  "Philosophy and meditation class",
  "Pranayama breathing practice",
  "Campus surrounded by nature in Ubud",
  "Anatomy and alignment class",
  "Students in meditation practice",
  "Early morning yoga practice",
  "Swimming pool and garden area",
  "Graduation day at Bali Yoga Ashram",
];

export const campusGallery: Img[] = campusAlts.map((alt, i) => ({
  src: `/images/yoga-school/bali-yoga-school-${String(i + 1).padStart(3, "0")}.webp`,
  alt,
}));

export const google = {
  rating: "5.0",
  reviews: "325+",
  href: "https://www.google.com/search?q=bali+yoga+ashram#lrd=0x2dd23d5097012611:0xf4bb9d644a0e4def,1,,,,",
};
