import { defineField, defineType } from "sanity";
import { slug } from "../shared/fields";

/** Rifugio o associazione partner (sezione Adozioni di helpetapp.com). */
export const shelter = defineType({
  name: "shelter", title: "Rifugio partner", type: "document",
  fields: [
    defineField({ name: "name", title: "Nome", type: "string", validation: (r) => r.required() }),
    slug("name"),
    defineField({ name: "city", title: "Città", type: "string", validation: (r) => r.required() }),
    defineField({ name: "address", title: "Indirizzo", type: "string" }),
    defineField({ name: "phone", title: "Telefono", type: "string" }),
    defineField({ name: "email", title: "Email (riceve le richieste \"Vorrei adottarlo\")", type: "string", validation: (r) => r.email() }),
    defineField({ name: "website", title: "Sito web", type: "url" }),
    defineField({ name: "hours", title: "Orari di visita", type: "string" }),
    defineField({ name: "description", title: "Presentazione", type: "text", rows: 4 }),
    defineField({ name: "logo", title: "Logo", type: "image" }),
    defineField({ name: "approved", title: "Approvato dal team Helpet", type: "boolean", initialValue: false, description: "Solo i rifugi approvati compaiono sul sito." }),
  ],
  preview: { select: { title: "name", subtitle: "city", ok: "approved" }, prepare: ({ title, subtitle, ok }) => ({ title, subtitle: `${ok ? "" : "DA APPROVARE · "}${subtitle ?? ""}` }) },
});
