import { defineField, defineType } from "sanity";
import { imageField } from "../shared/presentation";

export const partner = defineType({
  name: "partner", title: "Partner", type: "document",
  description: "Per arricchire un partner già elencato nelle impostazioni del sito, usa lo stesso nome.",
  fields: [
    defineField({ name: "name", title: "Nome", type: "string", validation: (r) => r.required() }),
    imageField("logo", "Logo"),
    defineField({ name: "url", title: "Sito web", type: "url", validation: (r) => r.uri({ scheme: ["https", "http"] }) }),
    defineField({ name: "description", title: "Descrizione", type: "text", rows: 3 }),
    defineField({
      name: "partnershipType", title: "Tipologia di partnership", type: "string",
      options: { list: [
        { title: "Compagnia assicurativa", value: "assicurativo" },
        { title: "Commerciale", value: "commerciale" },
        { title: "Tecnologico", value: "tecnologico" },
        { title: "Istituzionale", value: "istituzionale" },
        { title: "Altro", value: "altro" },
      ] },
    }),
    defineField({ name: "visible", title: "Visibile sul sito", type: "boolean", initialValue: true }),
  ],
  preview: { select: { title: "name", subtitle: "partnershipType", media: "logo" } },
});
