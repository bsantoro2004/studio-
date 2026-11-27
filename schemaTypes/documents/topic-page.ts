import { defineArrayMember, defineField, defineType } from "sanity";
import { draft, ctaText } from "../shared/fields";

export const topicPage = defineType({
  name: "topicPage", title: "Pagina di approfondimento", type: "document",
  description: "Testi delle pagine dell'architettura (assicurazione, app). L'indirizzo e la posizione nel sito sono fissati nel codice.",
  groups: [{ name: "testo", title: "Testo", default: true }, { name: "seo", title: "SEO" }, { name: "stato", title: "Stato" }],
  fields: [
    defineField({ name: "path", title: "Indirizzo della pagina", type: "string", readOnly: true, group: "stato", description: "Collega questo documento alla pagina del sito. Non modificare.", validation: (r) => r.required() }),
    defineField({ name: "h1", title: "Titolo (H1)", type: "string", group: "testo", validation: (r) => r.required() }),
    defineField({ name: "summary", title: "In breve (40–60 parole)", type: "text", rows: 4, group: "testo", description: "Risposta diretta e autonoma: è il testo che Google e le AI citano.", validation: (r) => r.max(600) }),
    defineField({ name: "keyFacts", title: "Dati chiave", type: "array", of: [defineArrayMember({ type: "keyFact" })], group: "testo" }),
    defineField({ name: "sections", title: "Sezioni", type: "array", of: [defineArrayMember({ type: "pageSection" })], group: "testo" }),
    defineField({ name: "faqs", title: "FAQ", type: "array", of: [defineArrayMember({ type: "faqItem" })], group: "testo" }),
    defineField({ name: "sources", title: "Fonti", type: "array", of: [defineArrayMember({ type: "source" })], group: "testo" }),
    defineField({ name: "title", title: "Titolo SEO (max 60 caratteri)", type: "string", group: "seo", validation: (r) => r.max(65) }),
    defineField({ name: "description", title: "Meta description (max 155 caratteri)", type: "text", rows: 2, group: "seo", validation: (r) => r.max(160) }),
    defineField({ name: "keyword", title: "Keyword principale", type: "string", group: "seo" }),
    defineField({ name: "author", title: "Autore", type: "reference", to: [{ type: "author" }], group: "stato" }),
    defineField({ name: "reviewer", title: "Revisore", type: "reference", to: [{ type: "author" }], group: "stato" }),
    defineField({ name: "updated", title: "Ultimo aggiornamento", type: "date", group: "stato" }),
    defineField({ ...ctaText, group: "testo" }),
    defineField({ ...draft, group: "stato" }),
  ],
  preview: { select: { title: "h1", path: "path", draft: "draft" }, prepare: ({ title, path, draft }) => ({ title, subtitle: `${draft ? "BOZZA · " : ""}${path}` }) },
});
