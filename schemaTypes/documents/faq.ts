import { defineField, defineType } from "sanity";

export const faq = defineType({
  name: "faq", title: "FAQ", type: "document",
  fields: [
    defineField({ name: "q", title: "Domanda", type: "string", validation: (r) => r.required() }),
    defineField({ name: "a", title: "Risposta", type: "text", rows: 4, validation: (r) => r.required() }),
    defineField({ name: "topic", title: "Argomento", type: "string", options: { list: ["app", "assicurazione", "convenzioni"] }, validation: (r) => r.required() }),
  ],
  preview: { select: { title: "q", subtitle: "topic" } },
});
