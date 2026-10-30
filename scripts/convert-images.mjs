// Converts the site's JPG/PNG photos in public/ to WebP and points the source code at the new files.
// The site serves images as-is (next.config images.unoptimized), so files must already be the right size here.
// Originals are backed up first, outside the repo.
// Usage:
//   node scripts/convert-images.mjs --dry-run   (reports sizes, touches nothing)
//   node scripts/convert-images.mjs             (backs up, converts, rewrites references in src/)
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

sharp.cache(false);

const ROOT = path.resolve(import.meta.dirname, "..");
const PUBLIC = path.join(ROOT, "public");
const SRC = path.join(ROOT, "src");
const dry = process.argv.includes("--dry-run");
const BACKUP = path.resolve(ROOT, "..", "_backups", `baliyogaashram-${new Date().toISOString().slice(0, 10)}`, "public-original");

// Largest rendered size is a full-bleed hero; none of the originals are wider than 1600px, so this only guards new uploads.
const MAX_WIDTH = 1920;
const WEBP = { quality: 75, effort: 6, smartSubsample: true };

// Byte-identical copies; the source now points at the first file of each pair.
const DUPLICATES = ["images/gallery/g-011.jpg", "images/courses/500-hour-yttc/slider/500-hour-yoga-ttc-bali-006.jpg"];
// Social crawlers (Facebook, LinkedIn, WhatsApp) handle JPEG most reliably, so the Open Graph image keeps a JPEG copy.
const KEEP_JPEG = ["images/bali-yoga-ashram-a-teacher-training-school.jpg"];

const walk = async (dir) =>
  (await Promise.all((await fs.readdir(dir, { withFileTypes: true })).map((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)])))).flat();
const rel = (f, base = PUBLIC) => path.relative(base, f).split(path.sep).join("/");
const mb = (n) => (n / 1e6).toFixed(2) + " MB";

if (!dry) {
  await fs.cp(PUBLIC, BACKUP, { recursive: true, force: false, errorOnExist: false });
  console.log("Backed up public/ to", BACKUP);
}

let before = 0, after = 0;
const converted = [];
for (const file of await walk(PUBLIC)) {
  const r = rel(file);
  if (!/\.(jpe?g|png)$/i.test(r)) continue;
  const size = (await fs.stat(file)).size;
  before += size;
  if (DUPLICATES.includes(r)) {
    if (!dry) await fs.rm(file);
    continue;
  }
  // Read into memory first: on Windows sharp holds the file open, which blocks deleting it.
  const input = await fs.readFile(file);
  const buf = await sharp(input).rotate().resize({ width: MAX_WIDTH, withoutEnlargement: true }).webp(WEBP).toBuffer();
  after += buf.length;
  const target = file.replace(/\.(jpe?g|png)$/i, ".webp");
  if (!dry) {
    await fs.writeFile(target, buf);
    if (KEEP_JPEG.includes(r)) after += size;
    else await fs.rm(file);
  }
  converted.push(r);
}

// Point every literal path in src/ at the .webp file (template-literal paths are updated by hand).
let edits = 0;
if (!dry) {
  for (const file of await walk(SRC)) {
    if (!/\.(tsx?|css)$/.test(file)) continue;
    const text = await fs.readFile(file, "utf8");
    let next = text;
    for (const r of converted) {
      const from = `/${r}`;
      if (KEEP_JPEG.includes(r)) continue; // its references are switched individually (OG keeps the JPEG)
      next = next.split(from).join(from.replace(/\.(jpe?g|png)$/i, ".webp"));
    }
    if (next !== text) {
      await fs.writeFile(file, next);
      edits++;
    }
  }
}

console.log(`images before: ${mb(before)} (${converted.length + DUPLICATES.length} files)`);
console.log(`images after:  ${mb(after)}  (${Math.round((1 - after / before) * 100)}% smaller)`);
if (!dry) console.log(`source files updated: ${edits}`);
