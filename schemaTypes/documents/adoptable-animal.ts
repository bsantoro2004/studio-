import { defineArrayMember, defineField, defineType } from "sanity";
import { slug } from "../shared/fields";

/**
 * Animale in adozione. In futuro lo pubblicheranno i rifugi dalla loro area riservata;
 * per ora lo inserisce il team. Va approvato prima di comparire sul sito.
 */
export const adoptableAnimal = defineType({
  name: "adoptableAnimal", title: "Animale in adozione", type: "document",
  fields: [
    defineField({ name: "name", title: "Nome", type: "string", validation: (r) => r.required() }),
    slug("name"),
    defineField({ name: "shelter", title: "Rifugio", type: "reference", to: [{ type: "shelter" }], validation: (r) => r.required() }),
    defineField({ name: "species", title: "Specie", type: "string", options: { list: [{ title: "Cane", value: "cane" }, { title: "Gatto", value: "gatto" }], layout: "radio" }, validation: (r) => r.required() }),
    defineField({ name: "breed", title: "Razza (vuoto = meticcio)", type: "string" }),
    defineField({ name: "sex", title: "Sesso", type: "string", options: { list: ["maschio", "femmina"], layout: "radio" } }),
    defineField({ name: "age", title: "Età (es. \"2 anni\", \"cucciolo\")", type: "string" }),
    defineField({ name: "size", title: "Taglia", type: "string", options: { list: ["piccola", "media", "grande"], layout: "radio" } }),
    defineField({ name: "character", title: "Carattere", type: "text", rows: 5 }),
    defineField({ name: "vaccinated", title: "Vaccinato", type: "boolean" }),
    defineField({ name: "sterilized", title: "Sterilizzato", type: "boolean" }),
    defineField({ name: "microchip", title: "Microchip", type: "boolean" }),
    defineField({
      name: "photos", title: "Foto", type: "array", validation: (r) => r.min(1),
      of: [defineArrayMember({ type: "image", options: { hotspot: true }, fields: [defineField({ name: "alt", title: "Testo alternativo", type: "string" })] })],
    }),
    defineField({ name: "status", title: "Stato", type: "string", options: { list: [{ title: "Disponibile", value: "disponibile" }, { title: "Adottato", value: "adottato" }], layout: "radio" }, initialValue: "disponibile" }),
    defineField({ name: "adoptedAt", title: "Data di adozione", type: "date", hidden: ({ document }) => document?.status !== "adottato", description: "Dopo 14 giorni la scheda esce dal sito e da Google." }),
    defineField({ name: "approved", title: "Approvato dal team Helpet", type: "boolean", initialValue: false, description: "Solo le schede approvate compaiono sul sito." }),
  ],
  preview: {
    select: { title: "name", species: "species", shelter: "shelter.name", status: "status", ok: "approved", media: "photos.0" },
    prepare: ({ title, species, shelter, status, ok, media }) => ({ title, media, subtitle: `${ok ? "" : "DA APPROVARE · "}${status === "adottato" ? "ADOTTATO · " : ""}${species ?? ""} · ${shelter ?? ""}` }),
  },
});
