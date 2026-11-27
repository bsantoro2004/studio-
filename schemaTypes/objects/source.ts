import { defineField, defineType } from "sanity";

export const source = defineType({
  name: "source", title: "Fonte", type: "object",
  fields: [defineField({ name: "label", title: "Titolo", type: "string" }), defineField({ name: "url", title: "Link", type: "url" })],
  preview: { select: { title: "label", subtitle: "url" } },
});
