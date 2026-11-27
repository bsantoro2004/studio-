import { defineField, defineType } from "sanity";

export const keyFact = defineType({
  name: "keyFact", title: "Dato chiave", type: "object",
  fields: [defineField({ name: "label", title: "Voce", type: "string" }), defineField({ name: "value", title: "Valore", type: "string" })],
  preview: { select: { title: "label", subtitle: "value" } },
});
