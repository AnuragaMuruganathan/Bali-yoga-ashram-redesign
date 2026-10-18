// Global site data: contact details, navigation, trust stats, video testimonials.

export const site = {
  name: "Bali Yoga Ashram",
  url: "https://www.baliyogaashram.com",
  phone: "+91-9045077797",
  phoneHref: "tel:+919045077797",
  whatsapp: "https://wa.me/919045077797",
  email: "baliyogaashram01@gmail.com",
  address:
    "Bhanuswari Resort & Spa, Jalan Tengkulak Tengah, Kemenuh, Sukawati, Gianyar, Bali 80552",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3945.8975639801743!2d115.27321901478295!3d-8.50932639388239!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd23d5097012611%3A0xf4bb9d644a0e4def!2sBali%20Yoga%20Ashram!5e0!3m2!1sen!2sin!4v1579584433743!5m2!1sen!2sin",
  notice: "Only a few seats left for November 2026",
  noticeShort: "Nov 2026: few seats left",
  tagline: "Yoga Alliance certified teacher training in Ubud, Bali",
  description:
    "Yoga Teacher Training in Bali at Bali Yoga Ashram: 20+ years of experience and Yoga Alliance certified 100–500 hour courses.",
  socials: [
    { name: "Facebook", href: "https://www.facebook.com/TheBaliYogaAshram" },
    { name: "Instagram", href: "https://instagram.com/baliyogaashramofficial" },
    { name: "YouTube", href: "https://youtube.com/channel/UCS4trE-V1L4fEgqDz-ly-9w" },
    { name: "Twitter", href: "https://twitter.com/AshramBali" },
  ] as { name: "Facebook" | "Instagram" | "YouTube" | "Twitter"; href: string }[],
};

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string; meta?: string }[];
};

export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Teacher Training",
    href: "/yoga-teacher-training/200-hour",
    children: [
      { label: "100 Hour YTT", href: "/yoga-teacher-training/100-hour", meta: "11 days · $1249" },
      { label: "200 Hour YTT", href: "/yoga-teacher-training/200-hour", meta: "21 days · $1899" },
      {
        label: "200 Hour Yin + Vinyasa Flow",
        href: "/yoga-teacher-training/200-hour-yin-vinyasa",
        meta: "21 days · $1999",
      },
      { label: "300 Hour YTT", href: "/yoga-teacher-training/300-hour", meta: "25 days · $2549" },
      { label: "500 Hour YTT", href: "/yoga-teacher-training/500-hour", meta: "46 days · $4499" },
    ],
  },
  {
    label: "Retreats",
    href: "/yoga-retreats",
    children: [
      { label: "5 Days Yoga Retreat", href: "/yoga-retreats/5-days", meta: "5 days · $999" },
      { label: "7 Days Yoga Retreat", href: "/yoga-retreats/7-days", meta: "7 days · $1499" },
      { label: "Ayurveda Course", href: "/ayurveda-course", meta: "8 days · from $199" },
    ],
  },
  { label: "Blog", href: "/blog" },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "About Us", href: "/about" },
      { label: "Our Teachers", href: "/teachers" },
    ],
  },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export const stats = [
  { value: "4.9/5", label: "Yoga Alliance rating" },
  { value: "5.0", label: "Google rating" },
  { value: "20+", label: "Years of experience" },
  { value: "2000+", label: "Graduates" },
];

export const youtubeTestimonials: string[] = [
  "y6Ss24WSs6U",
  "NACPRKNmSK4",
  "Ow-XYuAq7AI",
  "7A05OfrZPXM",
  "IOOwl9GFFQ0",
];

export const youtubeChannel = "https://youtube.com/channel/UCS4trE-V1L4fEgqDz-ly-9w";
