import { defineArrayMember, defineField, defineType } from "sanity";
import { imageField, linkField, linkFields, linksField } from "../shared/presentation";

export const siteSettings = defineType({
  name: "siteSettings", title: "Impostazioni del sito", type: "document",
  fields: [
    defineField({ name: "email", title: "Email di contatto", type: "string" }),
    defineField({ name: "whatsapp", title: "WhatsApp (formato internazionale, es. 393331234567)", type: "string" }),
    defineField({ name: "address", title: "Indirizzo sede legale", type: "string" }),
    defineField({ name: "operativeAddress", title: "Indirizzo sede operativa", type: "string" }),
    defineField({ name: "vat", title: "Partita IVA", type: "string" }),
    defineField({ name: "appStore", title: "Link App Store", type: "url" }),
    defineField({ name: "googlePlay", title: "Link Google Play", type: "url" }),
    defineField({
      name: "social", title: "Profili social (usati anche da Google e dalle AI per riconoscere Helpet)", type: "object",
      fields: ["instagram", "facebook", "tiktok", "linkedin", "youtube"].map((n) => defineField({ name: n, title: n[0].toUpperCase() + n.slice(1), type: "url" })),
    }),
    defineField({
      name: "header", title: "Header", type: "object",
      fields: [
        imageField("logo", "Logo"),
        defineField({ name: "showTrustBar", title: "Mostra la barra premi e partner sopra la testata", type: "boolean", initialValue: false, description: "Nel layout clean è spenta: premi e partner sono già nella home." }),
        defineField({ name: "showCtas", title: "Mostra i pulsanti", type: "boolean", initialValue: true }),
        defineField({ name: "stickyHeader", title: "Header fisso in alto durante lo scorrimento", type: "boolean", initialValue: true }),
        defineField({ name: "mobileStickyCTA", title: "Pulsanti fissi in basso su telefono", type: "boolean", initialValue: true }),
        linkField("primary", "CTA principale"),
        linkField("secondary", "CTA secondaria"),
        defineField({
          name: "navigation", title: "Navigazione principale", type: "array",
          of: [defineArrayMember({ type: "object", fields: [...linkFields, linksField("children", "Sottomenu")] })],
        }),
      ],
    }),
    defineField({
      name: "footer", title: "Footer", type: "object",
      fields: [
        imageField("logo", "Logo"),
        defineField({ name: "description", title: "Descrizione", type: "text", rows: 3 }),
        defineField({ name: "showNewsletter", title: "Mostra la newsletter", type: "boolean", initialValue: true }),
        defineField({ name: "newsletterTitle", title: "Newsletter: titolo", type: "string" }),
        defineField({ name: "newsletterText", title: "Newsletter: testo", type: "text", rows: 2 }),
        defineField({ name: "newsletterCta", title: "Newsletter: testo del pulsante", type: "string" }),
        defineField({ name: "newsletterConsent", title: "Newsletter: testo del consenso", type: "text", rows: 2, description: "Il link all'informativa privacy viene aggiunto in automatico." }),
        defineField({ name: "showSocial", title: "Mostra i social", type: "boolean", initialValue: true }),
        defineField({ name: "showStores", title: "Mostra i badge degli store", type: "boolean", initialValue: true }),
        defineField({
          name: "columns", title: "Colonne di navigazione", type: "array",
          of: [defineArrayMember({ type: "object", fields: [
            defineField({ name: "title", title: "Titolo", type: "string", validation: (r) => r.required() }),
            linksField("links", "Voci"),
          ] })],
        }),
        defineField({ name: "legalText", title: "Testo legale e societario", type: "text", rows: 6, description: "Testo approvato dall'ufficio competente: va riportato senza riscritture (sede, capitale, REA, P.IVA, PEC, IVASS/RUI, reclami)." }),
        linksField("legalLinks", "Link legali (Privacy, Cookie, Note legali…)"),
        linkField("brokerLink", "Link alle informazioni sul broker"),
      ],
    }),
    defineField({ name: "partners", title: "Partner (barra in alto)", type: "array", of: [defineArrayMember({ type: "string" })] }),
  ],
  preview: { prepare: () => ({ title: "Impostazioni del sito" }) },
});
