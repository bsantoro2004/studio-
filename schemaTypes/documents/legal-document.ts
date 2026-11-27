import { defineField, defineType } from "sanity";

export const legalDocument = defineType({
  name: "legalDocument", title: "Documento precontrattuale", type: "document",
  description: "DIP, condizioni, MUP, informativa: pubblicati su helpetservizi.it.",
  fields: [
    defineField({ name: "title", title: "Titolo", type: "string", validation: (r) => r.required() }),
    defineField({ name: "kind", title: "Tipo", type: "string", options: { list: ["DIP base", "DIP aggiuntivo", "Condizioni di assicurazione", "MUP", "Informativa vendita a distanza", "Altro"] } }),
    defineField({ name: "plan", title: "Piano", type: "reference", to: [{ type: "plan" }] }),
    defineField({ name: "file", title: "PDF", type: "file", options: { accept: "application/pdf" } }),
    defineField({ name: "version", title: "Versione", type: "string" }),
    defineField({ name: "validFrom", title: "In vigore dal", type: "date" }),
  ],
  preview: { select: { title: "title", subtitle: "version" } },
});
