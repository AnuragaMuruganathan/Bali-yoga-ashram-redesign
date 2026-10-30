import type { NextConfig } from "next";

// Old PHP URLs -> new routes (301) so existing SEO and inbound links keep working.
const legacy: Record<string, string> = {
  "/index.php": "/",
  "/100-hour-yoga-teacher-training-in-bali.php": "/yoga-teacher-training/100-hour",
  "/200-hour-yoga-teacher-training-in-bali.php": "/yoga-teacher-training/200-hour",
  "/200-hour-yin-yoga-and-vinyasa-flow-teacher-training-in-bali.php": "/yoga-teacher-training/200-hour-yin-vinyasa",
  "/300-hour-yoga-teacher-training-in-bali.php": "/yoga-teacher-training/300-hour",
  "/500-hour-yoga-teacher-training-in-bali.php": "/yoga-teacher-training/500-hour",
  "/yoga-retreats-in-bali.php": "/yoga-retreats",
  "/5-days-yoga-retreat-in-bali.php": "/yoga-retreats/5-days",
  "/7-days-yoga-retreat-in-bali.php": "/yoga-retreats/7-days",
  "/8-days-ayurveda-course-in-bali.php": "/ayurveda-course",
  "/about.php": "/about",
  "/our-teacher.php": "/teachers",
  "/gallery.php": "/gallery",
  "/payment.php": "/payment",
  "/contact-us.php": "/contact",
};

const nextConfig: NextConfig = {
  images: {
    // Serve image files as they are, without Vercel Image Optimization (no transformation quota used).
    // Local photos are pre-sized WebP (scripts/convert-images.mjs); blog covers use WordPress's own resized copies (src/lib/wp.ts).
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "i3.ytimg.com" },
      { protocol: "https", hostname: "i.ytimg.com" },
      { protocol: "https", hostname: "www.baliyogaashram.com", pathname: "/blog/wp-content/**" },
    ],
  },
  async redirects() {
    return Object.entries(legacy).map(([source, destination]) => ({ source, destination, permanent: true }));
  },
};

export default nextConfig;
