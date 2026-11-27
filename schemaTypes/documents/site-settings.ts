import { defineArrayMember, defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings", title: "Impostazioni del sito", type: "document",
  fields: [
    defineField({ name: "email", title: "Email di contatto", type: "string" }),
    defineField({ name: "whatsapp", title: "WhatsApp (formato internazionale, es. 393331234567)", type: "string" }),
    defineField({ name: "address", title: "Indirizzo sede legale", type: "string" }),
    defineField({ name: "vat", title: "Partita IVA", type: "string" }),
    defineField({ name: "appStore", title: "Link App Store", type: "url" }),
    defineField({ name: "googlePlay", title: "Link Google Play", type: "url" }),
    defineField({
      name: "social", title: "Profili social (usati anche da Google e dalle AI per riconoscere Helpet)", type: "object",
      fields: ["instagram", "facebook", "tiktok", "linkedin", "youtube"].map((n) => defineField({ name: n, title: n[0].toUpperCase() + n.slice(1), type: "url" })),
    }),
    defineField({ name: "partners", title: "Partner (barra in alto)", type: "array", of: [defineArrayMember({ type: "string" })] }),
  ],
  preview: { prepare: () => ({ title: "Impostazioni del sito" }) },
});
