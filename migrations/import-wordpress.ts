/**
 * Importa gli articoli del vecchio blog WordPress (blog.helpetapp.com) in Sanity.
 *
 * Uso:
 *   npx tsx migrations/import-wordpress.ts --file <posts.json> --dataset production [--dry-run]
 *
 * posts.json si ottiene da:
 *   https://blog.helpetapp.com/wp-json/wp/v2/posts?per_page=100&status=publish
 *     &_fields=id,slug,date,modified,title,excerpt,content,categories,featured_media
 *
 * Regole (guida Sanity "migration-html-import"):
 * - HTML → Portable Text con @portabletext/block-tools
 * - immagini scaricate e caricate in Sanity (non solo collegate)
 * - ID generati da Sanity; l'ID WordPress va nel campo `legacyId`, così l'import si può
 *   ripetere: gli articoli già importati vengono saltati
 * - stessi slug del vecchio blog, così i redirect 301 funzionano
 */
import { readFileSync } from "node:fs";
import { createClient } from "@sanity/client";
import { htmlToBlocks } from "@portabletext/block-tools";
import { createSchema } from "sanity";
import { JSDOM } from "jsdom";
import { EnvHttpProxyAgent, fetch as httpFetch } from "undici";
import { schemaTypes } from "../schemaTypes";

// Download dal blog: rispetta HTTPS_PROXY se impostato (ambienti con proxy), altrimenti connessione diretta.
const dispatcher = process.env.HTTPS_PROXY ? new EnvHttpProxyAgent() : undefined;
const get = (url: string) => httpFetch(url, { dispatcher });

const args = process.argv.slice(2);
const arg = (name: string) => { const i = args.indexOf(`--${name}`); return i >= 0 ? args[i + 1] : undefined; };
const FILE = arg("file");
const DATASET = arg("dataset") ?? "production";
const DRY = args.includes("--dry-run");


const client = createClient({
  projectId: "roznv9d2",
  dataset: DATASET,
  apiVersion: "2026-11-01",
  useCdn: false,
  token: process.env.SANITY_API_WRITE_TOKEN, // nel cloud: segnaposto, il token vero lo aggiunge il proxy
});

// ───────── Regole di mappatura ─────────

/** Articoli in portoghese (sezione Brasile): non importati. */
const SKIP = new Set([
  "content-vacina", "dar-banhos-em-gatos-afinal-isso-e-necessario-ou-nao", "como-cortar-a-unha-do-seu-cachorro",
  "microchip-para-pets", "o-que-levar-no-passeio-de-cachorro", "1341-2",
]);
/** Slug ripuliti (il redirect dal vecchio slug è in helpetapp-site/src/config/redirects.ts). */
const RENAME: Record<string, string> = { "come-calmare-un-cane-agitato-2": "come-calmare-un-cane-agitato" };
/** Categorie WordPress (slug) → nuove categorie (slug). Stessa mappa dei redirect. */
const CATEGORY_MAP: Record<string, string> = {
  benessere: "benessere", nutrizione: "nutrizione", viaggi: "viaggi", estate: "viaggi", curiosita: "curiosita",
  documenti: "documenti", notizia: "news", eventi: "news", features: "news", "app-helpet": "app-helpet",
};
const NEW_CATEGORIES: Record<string, [string, string]> = {
  benessere: ["Benessere", "Salute, prevenzione e cura quotidiana di cani e gatti."],
  nutrizione: ["Nutrizione", "Alimentazione corretta per cani e gatti."],
  viaggi: ["Viaggi", "Viaggiare e andare in vacanza con il tuo pet."],
  curiosita: ["Curiosità", "Comportamenti e curiosità sul mondo di cani e gatti."],
  documenti: ["Documenti", "Microchip, libretto sanitario, passaporto e documenti del pet."],
  news: ["News", "Novità, eventi e annunci di Helpet."],
  "app-helpet": ["App Helpet", "Come usare l'app Helpet per la salute del tuo pet."],
};
const FALLBACK_CATEGORY = "benessere";
/** Categorie WordPress per id (da /wp-json/wp/v2/categories). */
const WP_CATEGORIES: Record<number, string> = {
  44: "app-helpet", 8: "curiosita", 100: "documenti", 107: "estate", 12: "eventi", 42: "eventos", 5: "features",
  46: "noticias", 9: "notizia", 48: "nutricao", 13: "nutrizione", 50: "saude-e-bem-estar", 7: "benessere", 1: "uncategorized", 98: "viaggi",
};

// ───────── Utilità ─────────

type WpPost = {
  id: number; slug: string; date: string; modified: string; categories: number[]; featured_media: number;
  title: { rendered: string }; excerpt: { rendered: string }; content: { rendered: string };
};

const decode = (html: string) => new JSDOM(`<p>${html}</p>`).window.document.body.textContent?.replace(/\s+/g, " ").trim() ?? "";
const truncate = (s: string, n: number) => (s.length <= n ? s : `${s.slice(0, n - 1).replace(/\s+\S*$/, "")}…`);

const assetCache = new Map<string, string>();
/** Le immagini del CDN di WordPress (i0.wp.com/blog.helpetapp.com/...) puntano agli originali sul blog. */
const original = (url: string) => url.replace(/^https?:\/\/i[0-9]\.wp\.com\/(blog\.helpetapp\.com\/[^?]+).*$/, "https://$1");

async function uploadImage(rawUrl: string): Promise<string | undefined> {
  const url = original(rawUrl);
  if (assetCache.has(url)) return assetCache.get(url);
  if (DRY) { assetCache.set(url, `dry-${assetCache.size}`); return assetCache.get(url); }
  const res = await get(url);
  if (!res.ok) { console.warn(`  ! immagine non scaricata (${res.status}): ${url}`); return undefined; }
  const buf = Buffer.from(await res.arrayBuffer());
  // Sanity riconosce i file identici: la stessa immagine non viene caricata due volte.
  const asset = await client.assets.upload("image", buf, { filename: decodeURIComponent(url.split("/").pop() ?? "immagine") });
  assetCache.set(url, asset._id);
  return asset._id;
}

async function featuredImage(mediaId: number) {
  if (!mediaId) return undefined;
  const res = await get(`https://blog.helpetapp.com/wp-json/wp/v2/media/${mediaId}?_fields=source_url,alt_text`);
  if (!res.ok) return undefined;
  const m = (await res.json()) as { source_url: string; alt_text?: string };
  const ref = await uploadImage(m.source_url);
  return ref ? { _type: "image", asset: { _type: "reference", _ref: ref }, alt: m.alt_text || undefined } : undefined;
}

// Schema compilato: serve a block-tools per sapere quali blocchi, stili e annotazioni sono ammessi.
const compiled = createSchema({ name: "helpet", types: schemaTypes });
const bodyType = (compiled.get("post") as unknown as { fields: { name: string; type: never }[] }).fields.find((f) => f.name === "body")!.type;

async function toPortableText(html: string) {
  const doc = new JSDOM(html).window.document;
  // Pulizia: script, stili e blocchi vuoti di WordPress
  doc.querySelectorAll("script, style, noscript, iframe").forEach((el) => el.remove());
  // Carica prima tutte le immagini (htmlToBlocks è sincrono)
  const imgs = [...doc.querySelectorAll("img")];
  const refs = new Map<string, string>();
  for (const img of imgs) {
    const src = img.getAttribute("src");
    if (!src || src.startsWith("data:")) continue;
    const ref = await uploadImage(new URL(src, "https://blog.helpetapp.com").toString());
    if (ref) refs.set(src, ref);
  }
  return htmlToBlocks(doc.body.innerHTML, bodyType, {
    parseHtml: (h) => new JSDOM(h).window.document,
    rules: [
      {
        deserialize(el, next, block) {
          const tag = (el as Element).tagName?.toLowerCase();
          if (tag === "img") {
            const src = (el as Element).getAttribute("src");
            const ref = src ? refs.get(src) : undefined;
            if (!ref) return undefined;
            return block({ _type: "image", asset: { _type: "reference", _ref: ref }, alt: (el as Element).getAttribute("alt") || undefined });
          }
          if (tag === "a") {
            const href = (el as Element).getAttribute("href");
            if (!href) return undefined;
            // I link interni al vecchio blog puntano al nuovo indirizzo
            const fixed = href.replace(/^https?:\/\/blog\.helpetapp\.com\/(?!wp-content)/, "https://helpetapp.com/blog/").replace(/\/$/, "");
            return { _type: "__annotation", markDef: { _type: "link", href: fixed }, children: next(el.childNodes) } as never;
          }
          return undefined;
        },
      },
    ],
  });
}

/** Titoli senza salti di livello (H2 → H3 → H4): l'H1 della pagina è il titolo dell'articolo. */
export function normalizeHeadings<T extends { _type: string; style?: string }>(blocks: T[]): T[] {
  let prev = 1;
  return blocks.map((b) => {
    const m = b._type === "block" && b.style ? /^h([1-6])$/.exec(b.style) : null;
    if (!m) return b;
    const level = Math.max(2, Math.min(Number(m[1]), prev + 1));
    prev = level;
    return { ...b, style: `h${level}` };
  });
}

// ───────── Import ─────────

async function main() {
  if (!FILE) throw new Error("Manca --file <posts.json>");
  const posts = (JSON.parse(readFileSync(FILE, "utf8")) as WpPost[]).filter((p) => !SKIP.has(p.slug));
  console.log(`${posts.length} articoli da importare in "${DATASET}"${DRY ? " (prova, nessuna scrittura)" : ""}`);

  // Categorie: crea quelle mancanti (ID generati da Sanity)
  const existing = await client.fetch<{ _id: string; slug: string }[]>(`*[_type == "category"]{ _id, "slug": slug.current }`);
  const catIds = new Map(existing.map((c) => [c.slug, c._id]));
  for (const [slug, [title, description]] of Object.entries(NEW_CATEGORIES)) {
    if (catIds.has(slug)) continue;
    if (DRY) { catIds.set(slug, `dry-${slug}`); console.log(`  + categoria ${slug}`); continue; }
    const created = await client.create({ _type: "category", title, slug: { _type: "slug", current: slug }, description });
    catIds.set(slug, created._id);
    console.log(`  + categoria ${slug}`);
  }

  const authorId = (await client.fetch<string | null>(`*[_type == "author" && slug.current == "redazione"][0]._id`)) ?? undefined;
  const done = new Set(await client.fetch<string[]>(`*[_type == "post" && defined(legacyId)].legacyId`));

  let created = 0, skipped = 0;
  for (const p of posts) {
    const slug = RENAME[p.slug] ?? p.slug;
    if (done.has(String(p.id))) { skipped++; continue; }
    const wpCats = p.categories.map((id) => WP_CATEGORIES[id]).map((s) => CATEGORY_MAP[s]).filter(Boolean);
    const category = catIds.get(wpCats[0] ?? FALLBACK_CATEGORY)!;
    const body = normalizeHeadings(await toPortableText(p.content.rendered));
    const doc = {
      _type: "post",
      legacyId: String(p.id),
      title: decode(p.title.rendered),
      slug: { _type: "slug", current: slug },
      excerpt: truncate(decode(p.excerpt.rendered).replace(/\s*\[…\]$|\s*\[&hellip;\]$/, ""), 200),
      category: { _type: "reference", _ref: category },
      ...(authorId ? { author: { _type: "reference", _ref: authorId } } : {}),
      date: p.date.slice(0, 10),
      updated: p.modified.slice(0, 10),
      mainImage: await featuredImage(p.featured_media),
      body,
      draft: false,
    };
    if (DRY) {
      console.log(`  ~ ${slug} · ${wpCats[0] ?? FALLBACK_CATEGORY} · ${body.length} blocchi · ${body.filter((b) => b._type === "image").length} img`);
    } else {
      await client.create(doc);
      console.log(`  ✓ ${slug}`);
    }
    created++;
  }
  console.log(`\nFatto: ${created} ${DRY ? "da creare" : "creati"}, ${skipped} già presenti.`);
}

if (process.argv[1]?.endsWith("import-wordpress.ts")) main().catch((e) => { console.error(e); process.exit(1); });
