import { defineArrayMember, defineField, defineType } from "sanity";

export const plan = defineType({
  name: "plan", title: "Piano assicurativo", type: "document",
  fields: [
    defineField({ name: "planId", title: "Codice", type: "string", options: { list: ["start", "care", "full"] }, validation: (r) => r.required() }),
    defineField({ name: "name", title: "Nome", type: "string", validation: (r) => r.required() }),
    defineField({ name: "tagline", title: "Sottotitolo", type: "string" }),
    defineField({ name: "priceFrom", title: "Prezzo \"a partire da\"", type: "string" }),
    defineField({ name: "coverages", title: "Garanzie", type: "array", of: [defineArrayMember({ type: "string" })] }),
    defineField({ name: "highlight", title: "Evidenziato", type: "boolean" }),
    defineField({ name: "order", title: "Ordine", type: "number" }),
  ],
});
