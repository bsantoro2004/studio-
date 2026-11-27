import { defineArrayMember, defineField, defineType } from "sanity";

export const structure = defineType({
  name: "structure", title: "Struttura convenzionata", type: "document",
  fields: [
    defineField({ name: "name", title: "Nome", type: "string", validation: (r) => r.required() }),
    defineField({ name: "type", title: "Tipologia", type: "string", options: { list: ["Veterinario", "Toelettatura", "Pet shop", "Altro"] }, validation: (r) => r.required() }),
    defineField({ name: "city", title: "Città", type: "string", validation: (r) => r.required() }),
    defineField({ name: "address", title: "Indirizzo", type: "string" }),
    defineField({ name: "location", title: "Posizione (per la mappa)", type: "geopoint" }),
    defineField({ name: "services", title: "Servizi", type: "array", of: [defineArrayMember({ type: "string" })] }),
    defineField({ name: "example", title: "Struttura di esempio (non pubblicare)", type: "boolean", initialValue: false }),
  ],
  preview: { select: { title: "name", subtitle: "city" } },
});
