/**
 * Corregge i salti di livello dei titoli negli articoli importati da WordPress.
 * Uso: npx tsx migrations/fix-headings.ts --dataset production [--dry-run]
 */
import { createClient } from "@sanity/client";
import { normalizeHeadings } from "./import-wordpress";

const args = process.argv.slice(2);
const DATASET = args[args.indexOf("--dataset") + 1] ?? "production";
const DRY = args.includes("--dry-run");
const client = createClient({ projectId: "roznv9d2", dataset: DATASET, apiVersion: "2026-11-01", useCdn: false, token: process.env.SANITY_API_WRITE_TOKEN });

const posts = await client.fetch<{ _id: string; slug: string; body: { _type: string; style?: string }[] }[]>(
  `*[_type == "post" && defined(legacyId)]{ _id, "slug": slug.current, body }`,
);
let changed = 0;
for (const p of posts) {
  const fixed = normalizeHeadings(p.body ?? []);
  if (JSON.stringify(fixed) === JSON.stringify(p.body)) continue;
  changed++;
  console.log(`  ~ ${p.slug}`);
  if (!DRY) await client.patch(p._id).set({ body: fixed }).commit();
}
console.log(`${changed} articoli ${DRY ? "da correggere" : "corretti"}`);
