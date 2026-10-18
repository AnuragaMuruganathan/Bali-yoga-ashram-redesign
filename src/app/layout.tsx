import type { Metadata, Viewport } from "next";
import { Oswald, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";
import { TopBar } from "@/components/layout/TopBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { MotionProvider } from "@/components/motion/MotionProvider";

// Oswald for headings, numbers and labels; Source Sans 3 for reading text.
const oswald = Oswald({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-oswald", display: "swap" });
const sourceSans = Source_Sans_3({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-source-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Yoga Teacher Training in Bali | Bali Yoga Ashram",
    template: "%s | Bali Yoga Ashram",
  },
  description: site.description,
  icons: { icon: "/assets/img/bali-yoga-ashram-mark.svg" },
  openGraph: {
    type: "website",
    siteName: site.name,
    images: [{ url: "/images/bali-yoga-ashram-a-teacher-training-school.jpg", width: 1600, height: 740 }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#073b51",
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: site.name,
  url: site.url,
  logo: `${site.url}/assets/img/bali-yoga-ashram-logo.svg`,
  telephone: site.phone,
  email: site.email,
  address: { "@type": "PostalAddress", streetAddress: site.address, addressRegion: "Bali", addressCountry: "ID" },
  sameAs: site.socials.map((s) => s.href),
  aggregateRating: { "@type": "AggregateRating", ratingValue: "5.0", reviewCount: "325" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${oswald.variable} ${sourceSans.variable}`}>
      <body>
        <MotionProvider>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-full focus:bg-navy focus:px-4 focus:py-2 focus:text-white">
          Skip to content
        </a>
        <TopBar />
        <Header />
        <main id="main" className="-mt-[calc(var(--header-h)+0.75rem)]">
          {children}
        </main>
        <Footer />
        <WhatsAppFloat />
        <SmoothScroll />
        </MotionProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      </body>
    </html>
  );
}
