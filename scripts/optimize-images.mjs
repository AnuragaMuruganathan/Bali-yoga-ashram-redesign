// Shrinks public/ before deploying: moves unreferenced assets out, recompresses the rest.
// Originals are backed up first, outside the repo.
// Usage:
//   node scripts/optimize-images.mjs --dry-run   (writes results to --out, touches nothing in public/)
//   node scripts/optimize-images.mjs             (backs up, then rewrites public/ in place)
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

sharp.cache(false);

const ROOT = path.resolve(import.meta.dirname, "..");
const PUBLIC = path.join(ROOT, "public");
const args = process.argv.slice(2);
const dry = args.includes("--dry-run");
const outArg = args[args.indexOf("--out") + 1];
const BACKUP = path.resolve(ROOT, "..", "_backups", `baliyogaashram-${new Date().toISOString().slice(0, 10)}`);

const MAX_WIDTH = 2000; // largest rendered size is a full-bleed hero; 2000px covers 1440px screens at ~1.4x
const JPEG = { quality: 78, mozjpeg: true, progressive: true };

// Not referenced by any rendered page or source file (checked against every route + all 82 blog posts).
const UNUSED = [
  "assets/img/accommodation-bali-yoga-ashram-001.jpg", "assets/img/accommodation-bali-yoga-ashram-002.jpg",
  "assets/img/accommodation-bali-yoga-ashram-003.jpg", "assets/img/accommodation-bali-yoga-ashram-004.jpg",
  "assets/img/accommodation-bali-yoga-ashram-005.jpg", "assets/img/accommodation-bali-yoga-ashram-006.jpg",
  "assets/img/ba-divider-p.svg", "assets/img/bali-yoga-ashram-logo-w.svg", "assets/img/icons/icon-yogi.svg",
  "assets/img/logo.svg", "assets/img/wood-mark.svg",
  "images/4b42a1a2-a1e6-4d47-b3cb-0ca939766a8b.jpg", "images/balinese-temple-in-bali.jpg",
  "images/beach-excursion-in-bali.jpg", "images/bring-w.svg", "images/chakra-7-w.svg", "images/chakraa.svg",
  "images/chat-with-us.png", "images/check-round-w.svg", "images/cooking-class.jpg",
  "images/courses/figures/class-duration.jpg", "images/courses/figures/class-size.jpg",
  "images/courses/figures/food.jpg", "images/courses/figures/join-us.jpg", "images/courses/figures/location.jpg",
  "images/courses/figures/skill-level.jpg", "images/courses/figures/yoga-style.jpg",
  "images/courses/timeline/certification-school.jpg", "images/courses/timeline/check-in-school.jpg",
  "images/courses/timeline/check-out-school.jpg", "images/courses/timeline/opening-cermony-school.jpg",
  "images/courses/yin-vinyasa-flow/200-hour-yin-and-vinyasa-flow-yttc.jpg",
  "images/courses/yin-vinyasa-flow/what-is-vinyasa-flow-course.jpg",
  "images/day5.jpg", "images/day7.jpg", "images/dislike-w.svg", "images/flora-001.png", "images/flora-002.png",
  "images/floral-divider-001.png", "images/frame-circle-w.svg", "images/frame-circle.svg", "images/hidden-charge.jpg",
  "images/holy-water-temple66ca6c50c8dbe5671eba.jpg", "images/home.svg", "images/like-w.svg", "images/lotus.svg",
  "images/map-pin.svg", "images/nature-walk-in-bali.jpg", "images/note-icon.png", "images/page-title-xs.jpg",
  "images/page12345.jpg", "images/plus-w.svg", "images/pointing-right.svg", "images/popups/bg-popup-02.svg",
  "images/private-standard-room-01.jpg", "images/private-standard-room-02.jpg", "images/private-standard-room-03.jpg",
  "images/retreats/welcome-to-bali.jpg", "images/shared-deluxe-room-01.jpg", "images/shared-deluxe-room-02.jpg",
  "images/shared-deluxe-room-03.jpg", "images/taxi-cab.jpg", "images/tropical-monstera7ea1a93a839b12e371b3.svg",
  "images/vector/dot-divider.svg", "images/what-is-ashtanga-yoga-course.jpg", "images/writing.svg",
];

const walk = async (dir) =>
  (await Promise.all((await fs.readdir(dir, { withFileTypes: true })).map((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)])))).flat();
const rel = (f) => path.relative(PUBLIC, f).split(path.sep).join("/");
const mb = (n) => (n / 1e6).toFixed(2) + " MB";

const out = dry ? path.resolve(outArg ?? path.join(ROOT, ".optimize-preview")) : PUBLIC;
if (!dry) {
  // force:false keeps an earlier backup intact if the script is re-run.
  await fs.cp(PUBLIC, path.join(BACKUP, "public-original"), { recursive: true, force: false, errorOnExist: false });
  console.log("Backed up public/ to", path.join(BACKUP, "public-original"));
}

let before = 0, after = 0, removed = 0;
for (const file of await walk(PUBLIC)) {
  const r = rel(file);
  const size = (await fs.stat(file)).size;
  before += size;
  if (UNUSED.includes(r)) {
    removed += size;
    if (!dry) await fs.rm(file);
    continue;
  }
  const target = path.join(out, r);
  await fs.mkdir(path.dirname(target), { recursive: true });
  let buf = null;
  // Read into memory first: on Windows sharp holds the file open, which blocks overwriting it.
  const input = /\.(jpe?g|png)$/i.test(r) ? await fs.readFile(file) : null;
  if (/\.jpe?g$/i.test(r)) {
    buf = await sharp(input).rotate().resize({ width: MAX_WIDTH, withoutEnlargement: true }).jpeg(JPEG).toBuffer();
  } else if (/\.png$/i.test(r)) {
    buf = await sharp(input).resize({ width: MAX_WIDTH, withoutEnlargement: true }).png({ compressionLevel: 9, palette: true, quality: 85 }).toBuffer();
  }
  // Keep the original whenever re-encoding doesn't save at least 5%.
  if (buf && buf.length < size * 0.95) {
    await fs.writeFile(target, buf);
    after += buf.length;
  } else {
    if (dry) await fs.copyFile(file, target);
    after += size;
  }
}

console.log(`public/ before: ${mb(before)}`);
console.log(`unused assets ${dry ? "to remove" : "removed"}: ${mb(removed)}`);
console.log(`public/ after: ${mb(after)}  (${Math.round((1 - after / before) * 100)}% smaller)`);
