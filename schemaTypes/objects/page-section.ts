import { defineArrayMember, defineField, defineType } from "sanity";

export const pageSection = defineType({
  name: "pageSection", title: "Sezione", type: "object",
  fields: [
    defineField({ name: "h2", title: "Titolo della sezione (H2, meglio se è una domanda)", type: "string", validation: (r) => r.required() }),
    defineField({ name: "body", title: "Testo (la prima frase risponde al titolo)", type: "array", of: [defineArrayMember({ type: "block" })] }),
  ],
  preview: { select: { title: "h2" } },
});
