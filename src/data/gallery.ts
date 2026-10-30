// Gallery images: everything on gallery.json (2025 activities, location, assets) — existing files only, deduped.
import type { Img } from "./types";

const pad = (n: number) => String(n).padStart(3, "0");

const activities: Img[] = Array.from({ length: 17 }, (_, i) => ({
  src: `/images/gallery/2025/gallery-${pad(i + 1)}.webp`,
  alt: `Yoga and activities at Bali Yoga Ashram, photo ${i + 1}`,
}));

// g-009 does not exist on the source site; g-011 is a byte-identical copy of g-002; g-003 (jacuzzi + toilet), g-006 (bathroom) and g-007 (stock drinks) are left out.
const location: Img[] = [1, 2, 4, 5, 8, 10, 12, 13, 14, 15].map((n, i) => ({
  src: `/images/gallery/g-${pad(n)}.webp`,
  alt: `Bali Yoga Ashram location and surroundings in Ubud, photo ${i + 1}`,
}));

const campus: Img[] = [
  "gallery--2",
  "gallery--3",
  "gallery--4",
  "gallery--5",
  "gallery--6",
  "gallery--8",
  "gallery--9",
  "gallery-10",
].map((name, i) => ({
  src: `/assets/gallery/${name}.webp`,
  alt: `Life at Bali Yoga Ashram, photo ${i + 1}`,
}));

export const galleryImages: Img[] = [...activities, ...location, ...campus];

// Filter tabs on the gallery page.
export const galleryGroups = { training: activities, campus: [...campus, ...location] };
