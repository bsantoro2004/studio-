import { defineField } from "sanity";

/** Campi riutilizzati da più tipi di documento. */
export const slug = (source = "title") =>
  defineField({ name: "slug", title: "Slug (indirizzo)", type: "slug", options: { source, maxLength: 96 }, validation: (r) => r.required() });

export const seo = defineField({
  name: "seo", title: "SEO", type: "object", options: { collapsible: true, collapsed: true },
  fields: [
    defineField({ name: "title", title: "Titolo SEO (max 60 caratteri)", type: "string", validation: (r) => r.max(65) }),
    defineField({ name: "description", title: "Meta description (max 155 caratteri)", type: "text", rows: 2, validation: (r) => r.max(160) }),
  ],
});

export const draft = defineField({
  name: "draft", title: "Bozza (non indicizzare)", type: "boolean", initialValue: true,
  description: "Finché è attivo la pagina è noindex ed esclusa da sitemap e llms.txt.",
});


/** Frase sopra le due CTA ("Scarica l'app", "Acquista polizza pet"), scelta in base al contenuto. */
export const ctaText = defineField({
  name: "ctaText", title: "Frase sopra i pulsanti", type: "string",
  description: "Es. \"Le spese veterinarie impreviste? Proteggi il tuo pet\". Vuota = frase standard della sezione.",
  validation: (r) => r.max(140),
});
