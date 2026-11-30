import { defineArrayMember, defineField, defineType } from "sanity";
import { draft, ctaText } from "../shared/fields";
import { linkFields } from "../shared/presentation";

const EVENTS = [
  { title: "Navigazione interna (select_content)", value: "select_content" },
  { title: "Clic verso gli store (app_download)", value: "app_download" },
  { title: "Uscita verso un altro sito (outbound_click)", value: "outbound_click" },
  { title: "Modulo inviato (generate_lead)", value: "generate_lead" },
];

export const topicPage = defineType({
  name: "topicPage", title: "Pagina di approfondimento", type: "document",
  description: "Testi delle pagine interne (app, servizi, adozioni, assicurazioni, convenzioni, chi siamo, FAQ, Magazine…). L'indirizzo e la posizione nel sito sono fissati nel codice.",
  groups: [{ name: "testo", title: "Testo", default: true }, { name: "seo", title: "SEO" }, { name: "stato", title: "Stato" }],
  fields: [
    defineField({ name: "path", title: "Indirizzo della pagina", type: "string", readOnly: true, group: "stato", description: "Collega questo documento alla pagina del sito. Non modificare.", validation: (r) => r.required() }),
    defineField({ name: "h1", title: "Titolo (H1)", type: "string", group: "testo", validation: (r) => r.required() }),
    defineField({ name: "intro", title: "Introduzione (sotto il titolo)", type: "text", rows: 3, group: "testo", description: "Hero / introduzione: due o tre frasi che aprono la pagina." }),
    defineField({ name: "summary", title: "In breve (40–60 parole)", type: "text", rows: 4, group: "testo", description: "Risposta diretta e autonoma: è il testo che Google e le AI citano.", validation: (r) => r.max(600) }),
    defineField({ name: "keyFacts", title: "Dati chiave", type: "array", of: [defineArrayMember({ type: "keyFact" })], group: "testo" }),
    defineField({ name: "sections", title: "Sezioni", type: "array", of: [defineArrayMember({ type: "pageSection" })], group: "testo" }),
    defineField({ name: "faqs", title: "FAQ", type: "array", of: [defineArrayMember({ type: "faqItem" })], group: "testo" }),
    defineField({ name: "sources", title: "Fonti", type: "array", of: [defineArrayMember({ type: "source" })], group: "testo" }),
    defineField({
      name: "ctas", title: "Pulsanti della pagina", type: "array", group: "testo",
      description: "Il primo è il pulsante principale. Per gli store usa /scarica-app?da=<codice>: il sito sceglie lo store giusto e aggiunge i parametri di campagna. Non scrivere UTM a mano.",
      of: [defineArrayMember({
        type: "object",
        fields: [...linkFields, defineField({ name: "event", title: "Evento GA4", type: "string", options: { list: EVENTS }, initialValue: "select_content" })],
        preview: { select: { title: "label", subtitle: "href" } },
      })],
      validation: (r) => r.max(3),
    }),
    defineField({ name: "title", title: "Titolo SEO (max 60 caratteri)", type: "string", group: "seo", validation: (r) => r.max(60).warning("Oltre 60 caratteri Google può troncare il titolo.") }),
    defineField({ name: "description", title: "Meta description (max 155 caratteri)", type: "text", rows: 2, group: "seo", validation: (r) => r.max(155).warning("Oltre 155 caratteri Google può troncare la descrizione.") }),
    defineField({ name: "keyword", title: "Keyword principale", type: "string", group: "seo" }),
    defineField({ name: "keywordNotes", title: "Keyword e metriche disponibili", type: "text", rows: 2, group: "seo", description: "Dal documento editoriale (OpenSEO/Search Console). Non compare sul sito." }),
    defineField({ name: "need", title: "Bisogno strategico", type: "string", group: "seo", description: "Es. Organizzare · Prevenire · Gestire. Non compare sul sito." }),
    defineField({ name: "funnel", title: "Ruolo nel funnel", type: "string", group: "seo", description: "Es. Considerazione → Download app. Non compare sul sito." }),
    defineField({ name: "author", title: "Autore", type: "reference", to: [{ type: "author" }], group: "stato" }),
    defineField({ name: "reviewer", title: "Revisore", type: "reference", to: [{ type: "author" }], group: "stato" }),
    defineField({ name: "updated", title: "Ultimo aggiornamento", type: "date", group: "stato" }),
    defineField({ ...ctaText, group: "testo" }),
    defineField({ name: "verificationNotes", title: "Note di verifica prima della pubblicazione", type: "text", rows: 4, group: "stato", description: "Cosa controllare prima di pubblicare (funzioni, partner, compliance). Non compare sul sito." }),
    defineField({ ...draft, group: "stato" }),
  ],
  preview: { select: { title: "h1", path: "path", draft: "draft" }, prepare: ({ title, path, draft }) => ({ title, subtitle: `${draft ? "BOZZA · " : ""}${path}` }) },
});
