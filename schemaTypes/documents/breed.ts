import { defineField, defineType } from "sanity";
import { slug, draft, ctaText } from "../shared/fields";

export const BREED_SECTIONS = [
  ["carattere", "Carattere"],
  ["aspetto", "Taglia e aspetto"],
  ["salute", "Salute e predisposizioni"],
  ["alimentazione", "Alimentazione e attività"],
  ["costi", "Costi di mantenimento"],
  ["assicurazione", "Assicurazione: cosa considerare"],
] as const;

export const breed = defineType({
  name: "breed", title: "Razza", type: "document",
  fields: [
    defineField({ name: "name", title: "Nome", type: "string", validation: (r) => r.required() }),
    slug("name"),
    defineField({ name: "species", title: "Specie", type: "string", options: { list: [{ title: "Cane", value: "cani" }, { title: "Gatto", value: "gatti" }], layout: "radio" }, validation: (r) => r.required() }),
    defineField({ name: "size", title: "Taglia", type: "string" }),
    defineField({ name: "summary", title: "In breve (40–60 parole)", type: "text", rows: 3 }),
    defineField({ name: "image", title: "Foto", type: "image", options: { hotspot: true }, fields: [{ name: "alt", title: "Testo alternativo", type: "string" }] }),
    ...BREED_SECTIONS.map(([name, title]) => defineField({ name, title, type: "text", rows: 5 })),
    defineField({ name: "reviewer", title: "Revisore veterinario", type: "reference", to: [{ type: "author" }] }),
    ctaText,
    draft,
  ],
  preview: { select: { title: "name", subtitle: "species", draft: "draft" }, prepare: ({ title, subtitle, draft }) => ({ title, subtitle: `${draft ? "BOZZA · " : ""}${subtitle}` }) },
});
