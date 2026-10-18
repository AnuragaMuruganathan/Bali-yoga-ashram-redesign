// One-off: pulls images + page text from the live site into public/ and content-raw/.
// Usage: node scripts/harvest.mjs
import * as cheerio from "cheerio";
import fs from "node:fs/promises";
import path from "node:path";

const ORIGIN = "https://www.baliyogaashram.com";
const ROOT = path.resolve(import.meta.dirname, "..");
const PAGES = {
  home: "/",
  "100-hour": "/100-hour-yoga-teacher-training-in-bali.php",
  "200-hour": "/200-hour-yoga-teacher-training-in-bali.php",
  "200-hour-yin-vinyasa": "/200-hour-yin-yoga-and-vinyasa-flow-teacher-training-in-bali.php",
  "300-hour": "/300-hour-yoga-teacher-training-in-bali.php",
  "500-hour": "/500-hour-yoga-teacher-training-in-bali.php",
  retreats: "/yoga-retreats-in-bali.php",
  "5-days-retreat": "/5-days-yoga-retreat-in-bali.php",
  "7-days-retreat": "/7-days-yoga-retreat-in-bali.php",
  ayurveda: "/8-days-ayurveda-course-in-bali.php",
  about: "/about.php",
  teachers: "/our-teacher.php",
  gallery: "/gallery.php",
  payment: "/payment.php",
  contact: "/contact-us.php",
};

const images = new Set();

// Local file path for an image URL: same path as on the site, spaces -> dashes, no query.
export function localPath(u) {
  return decodeURIComponent(u.pathname).replace(/\s+/g, "-");
}

async function get(url, tries = 6) {
  for (let i = 0; i < tries; i++) {
    try {
      const r = await fetch(url, { headers: { "user-agent": "Mozilla/5.0 harvest" } });
      if (r.ok) return r;
      if (r.status === 404) return null;
    } catch {}
    await new Promise((s) => setTimeout(s, 800 * (i + 1)));
  }
  return null;
}

function collectImages($, base) {
  const add = (src) => {
    if (!src || src.startsWith("data:")) return;
    try {
      const u = new URL(src.trim(), base);
      if (u.hostname.endsWith("baliyogaashram.com") && /\.(jpe?g|png|webp|svg|gif)$/i.test(u.pathname)) images.add(u.href.split("?")[0]);
    } catch {}
  };
  $("img").each((_, el) => {
    for (const a of ["src", "data-src", "data-lazy-src", "data-original"]) add($(el).attr(a));
    for (const a of ["srcset", "data-srcset"]) ($(el).attr(a) || "").split(",").forEach((p) => add(p.trim().split(" ")[0]));
  });
  $("source").each((_, el) => ($(el).attr("srcset") || "").split(",").forEach((p) => add(p.trim().split(" ")[0])));
  $("a[href]").each((_, el) => add($(el).attr("href")));
  $("[style]").each((_, el) => {
    for (const m of ($(el).attr("style") || "").matchAll(/url\(['"]?([^'")]+)['"]?\)/g)) add(m[1]);
  });
  $("style").each((_, el) => {
    for (const m of $(el).text().matchAll(/url\(['"]?([^'")]+)['"]?\)/g)) add(m[1]);
  });
}

// Ordered block list: headings, paragraphs, list items, table rows, images.
function extract($) {
  $("script,style,noscript,header,footer,nav,iframe,svg").remove();
  const blocks = [];
  $("body")
    .find("h1,h2,h3,h4,h5,h6,p,li,tr,img")
    .each((_, el) => {
      const tag = el.tagName.toLowerCase();
      if (tag === "img") {
        const src = $(el).attr("data-src") || $(el).attr("src");
        if (src) blocks.push({ t: "img", src, alt: $(el).attr("alt") || "" });
        return;
      }
      if (tag === "li" && $(el).find("li,p").length) return;
      if (tag === "p" && $(el).parents("li").length) return;
      if (tag === "tr") {
        const cells = $(el).find("th,td").map((_, c) => $(c).text().replace(/\s+/g, " ").trim()).get();
        if (cells.some(Boolean)) blocks.push({ t: "tr", cells });
        return;
      }
      const text = $(el).text().replace(/\s+/g, " ").trim();
      if (text) blocks.push({ t: tag, text });
    });
  return blocks;
}

await fs.mkdir(path.join(ROOT, "content-raw"), { recursive: true });

for (const [name, p] of Object.entries(PAGES)) {
  const url = ORIGIN + p;
  const r = await get(url);
  if (!r) {
    console.warn("page failed", url);
    continue;
  }
  const html = await r.text();
  const $ = cheerio.load(html);
  collectImages($, url);
  const meta = {
    title: $("title").text().trim(),
    description: $('meta[name="description"]').attr("content") || "",
    youtube: [...new Set([...html.matchAll(/(?:youtube\.com\/(?:embed\/|watch\?v=)|youtu\.be\/|ytimg\.com\/vi\/)([\w-]{11})/g)].map((m) => m[1]))],
  };
  const blocks = extract($);
  await fs.writeFile(path.join(ROOT, "content-raw", `${name}.json`), JSON.stringify({ url, ...meta, blocks }, null, 1));
  console.log("page", name, blocks.length, "blocks");
}

// Blog: check for a WordPress REST API.
const wp = await get(ORIGIN + "/blog/wp-json/wp/v2/posts?per_page=100&_embed");
if (wp && (wp.headers.get("content-type") || "").includes("json")) {
  const posts = await wp.json();
  await fs.writeFile(path.join(ROOT, "content-raw", "blog.json"), JSON.stringify(posts.map((p) => ({ slug: p.slug, date: p.date, title: p.title?.rendered, excerpt: p.excerpt?.rendered, link: p.link, image: p._embedded?.["wp:featuredmedia"]?.[0]?.source_url })), null, 1));
  console.log("blog posts", posts.length);
} else {
  const b = await get(ORIGIN + "/blog");
  if (b) {
    const $ = cheerio.load(await b.text());
    const posts = [];
    $("article, .post, .blog-post, .card").each((_, el) => {
      const a = $(el).find("a[href]").first();
      const title = $(el).find("h1,h2,h3,h4").first().text().trim();
      if (title && a.attr("href")) posts.push({ title, link: new URL(a.attr("href"), ORIGIN + "/blog/").href, image: $(el).find("img").attr("src") || null, excerpt: $(el).find("p").first().text().trim() });
    });
    await fs.writeFile(path.join(ROOT, "content-raw", "blog.json"), JSON.stringify(posts, null, 1));
    console.log("blog (html) posts", posts.length);
  }
}

// Download images with limited concurrency.
const list = [...images];
let ok = 0, fail = 0;
const failed = [];
async function worker() {
  while (list.length) {
    const href = list.shift();
    const u = new URL(href);
    const dest = path.join(ROOT, "public", localPath(u));
    try {
      await fs.access(dest);
      ok++;
      continue;
    } catch {}
    const r = await get(href);
    if (!r) {
      fail++;
      failed.push(href);
      continue;
    }
    await fs.mkdir(path.dirname(dest), { recursive: true });
    await fs.writeFile(dest, Buffer.from(await r.arrayBuffer()));
    ok++;
  }
}
await Promise.all(Array.from({ length: 2 }, worker));
await fs.writeFile(path.join(ROOT, "content-raw", "_images.json"), JSON.stringify({ ok, fail, failed }, null, 1));
console.log("images ok", ok, "failed", fail);
