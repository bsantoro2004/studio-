import { defineField, defineType } from "sanity";

export const review = defineType({
  name: "review", title: "Recensione", type: "document",
  fields: [
    defineField({ name: "text", title: "Testo", type: "text", rows: 3, validation: (r) => r.required() }),
    defineField({ name: "name", title: "Nome", type: "string", validation: (r) => r.required() }),
    defineField({ name: "rating", title: "Voto", type: "number", validation: (r) => r.required().min(1).max(5) }),
    defineField({ name: "pet", title: "Animale", type: "string", options: { list: ["Cane", "Gatto"] } }),
    defineField({ name: "source", title: "Fonte", type: "string", options: { list: ["Google", "Trustpilot", "App Store", "Google Play"] } }),
    defineField({ name: "url", title: "Link alla recensione originale", type: "url" }),
    defineField({ name: "example", title: "Recensione di esempio (non pubblicare)", type: "boolean", initialValue: false }),
  ],
  preview: { select: { title: "name", subtitle: "text" } },
});
