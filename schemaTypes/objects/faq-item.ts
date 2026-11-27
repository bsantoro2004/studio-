import { defineField, defineType } from "sanity";

export const faqItem = defineType({
  name: "faqItem", title: "Domanda", type: "object",
  fields: [defineField({ name: "q", title: "Domanda", type: "string" }), defineField({ name: "a", title: "Risposta", type: "text", rows: 3 })],
  preview: { select: { title: "q" } },
});
