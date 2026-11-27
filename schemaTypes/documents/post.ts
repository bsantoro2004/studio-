import { defineArrayMember, defineField, defineType } from "sanity";
import { slug, seo, draft, ctaText } from "../shared/fields";

export const post = defineType({
  name: "post", title: "Articolo", type: "document",
  fields: [
    defineField({ name: "title", title: "Titolo (H1)", type: "string", validation: (r) => r.required() }),
    slug(),
    defineField({ name: "summary", title: "In breve (40–60 parole)", type: "text", rows: 3, description: "Risposta diretta in apertura: è il testo che Google e le AI citano." }),
    defineField({ name: "excerpt", title: "Estratto per gli elenchi", type: "text", rows: 2, validation: (r) => r.required().max(200) }),
    defineField({
      name: "mainImage", title: "Immagine principale", type: "image", options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Testo alternativo", type: "string", description: "Descrivi l'immagine (accessibilità e SEO)." })],
    }),
    defineField({ name: "category", title: "Categoria", type: "reference", to: [{ type: "category" }], validation: (r) => r.required() }),
    defineField({ name: "author", title: "Autore", type: "reference", to: [{ type: "author" }] }),
    defineField({ name: "reviewer", title: "Revisore", type: "reference", to: [{ type: "author" }] }),
    defineField({ name: "date", title: "Data di pubblicazione", type: "date", validation: (r) => r.required() }),
    defineField({ name: "updated", title: "Ultimo aggiornamento", type: "date" }),
    defineField({ name: "body", title: "Testo", type: "array", of: [defineArrayMember({ type: "block" }), defineArrayMember({ type: "image", options: { hotspot: true }, fields: [{ name: "alt", title: "Testo alternativo", type: "string" }] })] }),
    defineField({ name: "faqs", title: "FAQ", type: "array", of: [defineArrayMember({ type: "faqItem" })] }),
    ctaText,
    draft, seo,
    defineField({ name: "legacyId", title: "ID WordPress", type: "string", readOnly: true, description: "Articolo importato dal vecchio blog. Non modificare." }),
  ],
  orderings: [{ title: "Data", name: "date", by: [{ field: "date", direction: "desc" }] }],
  preview: { select: { title: "title", subtitle: "date", draft: "draft" }, prepare: ({ title, subtitle, draft }) => ({ title, subtitle: `${draft ? "BOZZA · " : ""}${subtitle ?? ""}` }) },
});
