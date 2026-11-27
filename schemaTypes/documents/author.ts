import { defineArrayMember, defineField, defineType } from "sanity";
import { slug } from "../shared/fields";

export const author = defineType({
  name: "author", title: "Autore", type: "document",
  fields: [
    defineField({ name: "name", title: "Nome", type: "string", validation: (r) => r.required() }), slug("name"),
    defineField({ name: "role", title: "Ruolo", type: "string" }),
    defineField({ name: "kind", title: "Tipo", type: "string", options: { list: [{ title: "Persona", value: "Person" }, { title: "Organizzazione", value: "Organization" }] }, initialValue: "Person" }),
    defineField({ name: "bio", title: "Biografia", type: "text", rows: 4 }),
    defineField({ name: "photo", title: "Foto", type: "image" }),
    defineField({ name: "sameAs", title: "Profili (LinkedIn, Ordine dei veterinari…)", type: "array", of: [defineArrayMember({ type: "url" })] }),
  ],
});
