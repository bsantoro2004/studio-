import { defineField, defineType } from "sanity";

export const award = defineType({
  name: "award", title: "Premio", type: "document",
  fields: [
    defineField({ name: "name", title: "Premio", type: "string", validation: (r) => r.required() }),
    defineField({ name: "issuer", title: "Ente", type: "string" }),
    defineField({ name: "year", title: "Anno", type: "string" }),
    defineField({ name: "url", title: "Link", type: "url" }),
    defineField({ name: "logo", title: "Logo", type: "image" }),
  ],
});
