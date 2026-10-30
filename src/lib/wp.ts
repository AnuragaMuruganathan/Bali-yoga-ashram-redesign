// Reads posts from the existing WordPress blog (www.baliyogaashram.com/blog) via its REST API.
const API = "https://www.baliyogaashram.com/blog/wp-json/wp/v2";
export const REVALIDATE = 3600;

export type Post = {
  slug: string;
  date: string;
  title: string;
  excerpt: string;
  content: string;
  image: string | null; // ~1024px copy, for cards
  imageLarge: string | null; // ~1536px copy, for the article header
  author?: string;
};

type WpMedia = { source_url?: string; media_details?: { sizes?: Record<string, { source_url: string }> } };

type WpPost = {
  slug: string;
  date: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  content?: { rendered: string };
  _embedded?: { "wp:featuredmedia"?: WpMedia[]; author?: { name?: string }[] };
};

const entities: Record<string, string> = { "&amp;": "&", "&#8217;": "’", "&#8216;": "‘", "&#8220;": "“", "&#8221;": "”", "&#8211;": "–", "&#8212;": "—", "&hellip;": "…", "&#038;": "&", "&nbsp;": " ", "&#8230;": "…" };
export const decode = (s: string) => s.replace(/&[#\w]+;/g, (m) => entities[m] ?? m);
const strip = (html: string) => decode(html.replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").replace(/\s*\[…\]\s*$/, "…").trim();

// Images are served unoptimized, so pick the closest of WordPress's own resized copies instead of the full original.
const pick = (m: WpMedia | undefined, names: string[]) => {
  const sizes = m?.media_details?.sizes ?? {};
  for (const n of names) if (sizes[n]?.source_url) return sizes[n].source_url;
  return m?.source_url ?? null;
};

function map(p: WpPost): Post {
  const media = p._embedded?.["wp:featuredmedia"]?.[0];
  return {
    slug: p.slug,
    date: p.date,
    title: decode(p.title.rendered),
    excerpt: strip(p.excerpt.rendered),
    content: p.content?.rendered ?? "",
    image: pick(media, ["large", "1536x1536"]),
    imageLarge: pick(media, ["1536x1536", "large"]),
    author: p._embedded?.author?.[0]?.name,
  };
}

export async function getPosts(): Promise<Post[]> {
  try {
    const r = await fetch(`${API}/posts?per_page=100&_embed=wp:featuredmedia&_fields=slug,date,title,excerpt,_links,_embedded`, { next: { revalidate: REVALIDATE } });
    if (!r.ok) return [];
    return ((await r.json()) as WpPost[]).map(map);
  } catch {
    return [];
  }
}

export async function getPost(slug: string): Promise<Post | null> {
  try {
    const r = await fetch(`${API}/posts?slug=${encodeURIComponent(slug)}&_embed`, { next: { revalidate: REVALIDATE } });
    if (!r.ok) return null;
    const [p] = (await r.json()) as WpPost[];
    return p ? map(p) : null;
  } catch {
    return null;
  }
}

export const formatDate = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
