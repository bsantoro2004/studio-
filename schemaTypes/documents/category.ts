import { defineField, defineType } from "sanity";
import { slug } from "../shared/fields";

export const category = defineType({
  name: "category", title: "Categoria blog", type: "document",
  fields: [defineField({ name: "title", title: "Nome", type: "string", validation: (r) => r.required() }), slug(), defineField({ name: "description", title: "Descrizione", type: "text", rows: 3 })],
});
