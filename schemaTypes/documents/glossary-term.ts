import { defineArrayMember, defineField, defineType } from "sanity";
import { slug } from "../shared/fields";

export const glossaryTerm = defineType({
  name: "glossaryTerm", title: "Termine del glossario", type: "document",
  fields: [
    defineField({ name: "term", title: "Termine", type: "string", validation: (r) => r.required() }),
    slug("term"),
    defineField({ name: "definition", title: "Definizione (2–3 frasi autonome, con un esempio)", type: "text", rows: 4, validation: (r) => r.required() }),
    defineField({ name: "related", title: "Termini collegati", type: "array", of: [defineArrayMember({ type: "reference", to: [{ type: "glossaryTerm" }] })] }),
  ],
  orderings: [{ title: "Alfabetico", name: "term", by: [{ field: "term", direction: "asc" }] }],
  preview: { select: { title: "term", subtitle: "definition" } },
});
