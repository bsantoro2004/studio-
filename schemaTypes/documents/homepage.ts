import { defineArrayMember, defineField, defineType } from "sanity";
import { ctaText, seo } from "../shared/fields";
import { imageField, linkField, sectionText, sectionTitle } from "../shared/presentation";

const visible = defineField({ name: "visible", title: "Visibile", type: "boolean", initialValue: true });
const image = imageField("image", "Immagine");
const primary = linkField("primary", "CTA principale");
const secondary = linkField("secondary", "CTA secondaria");
const storeBadges = defineField({ name: "showStores", title: "Mostra i badge degli store", type: "boolean", initialValue: true });

const cards = (title: string) => defineField({
  name: "cards", title, type: "array",
  description: "Lascia vuoto per usare gli elementi già presenti sul sito.",
  of: [defineArrayMember({
    type: "object",
    fields: [
      defineField({ ...sectionTitle, validation: (r) => r.required() }),
      sectionText, image, primary,
    ],
    preview: { select: { title: "title", media: "image" } },
  })],
});

function section(name: string, title: string, fields: ReturnType<typeof defineField>[]) {
  return defineArrayMember({
    name, title, type: "object",
    fields: [visible, sectionTitle, sectionText, ...fields],
    preview: {
      select: { subtitle: "title", visible: "visible", media: "image" },
      prepare: ({ subtitle, visible, media }) => ({ title, subtitle: visible === false ? "Nascosta" : subtitle, media }),
    },
  });
}

const sections = [
  section("hero", "Hero", [image, primary, secondary, storeBadges]),
  section("help", "Come possiamo aiutarti?", [
    cards("Percorsi"),
    defineField({
      name: "adoptions", title: "Animali in adozione", type: "object",
      fields: [visible, sectionTitle, primary],
    }),
  ]),
  section("app", "L’app Helpet", [
    image, primary, secondary,
    defineField({
      name: "reviews", title: "Recensioni", type: "object",
      fields: [visible, sectionTitle, primary],
    }),
  ]),
  section("services", "Strutture e servizi", [
    cards("Categorie"), primary, secondary,
    defineField({
      name: "recruitment", title: "Invito a diventare partner", type: "object",
      fields: [visible, sectionTitle, sectionText, primary],
    }),
  ]),
  section("insurance", "Consapevolezza assicurativa", [image, primary, secondary]),
  section("recognition", "Premi e Partner", [
    image, cards("Loghi stampa"), primary,
    defineField({ name: "awardsTitle", title: "Titolo premi", type: "string" }),
    defineField({ name: "partnersTitle", title: "Titolo partner", type: "string" }),
    defineField({
      name: "partners", title: "Partner in evidenza", type: "array",
      description: "Seleziona e ordina i partner. A campo vuoto, il sito riutilizza l’elenco storico e gli eventuali dettagli dei documenti Partner.",
      of: [defineArrayMember({ type: "reference", to: [{ type: "partner" }] })],
      validation: (r) => r.unique(),
    }),
  ]),
  section("magazine", "Magazine", [linkField("allPosts", "Link a tutti gli articoli"), primary, secondary, ctaText]),
  section("download", "Download app", [image, primary, secondary, storeBadges]),
];

export const homepage = defineType({
  name: "homepage", title: "Homepage", type: "document",
  fields: [
    defineField({
      name: "sections", title: "Sezioni", type: "array",
      description: "Trascina le sezioni per riordinarle. Premi e Partner segue la posizione del Magazine e lo precede sempre. Usa Visibile per nascondere una sezione. Le sezioni assenti mantengono i contenuti predefiniti.",
      of: sections,
      initialValue: sections.map(({ name }) => ({ _type: name, _key: name, visible: true })),
      validation: (r) => r.custom((value) => {
        const types = (value ?? []).flatMap((item) =>
          item && typeof item === "object" && "_type" in item ? [item._type] : [],
        );
        return new Set(types).size === types.length || "Aggiungi ogni sezione una sola volta.";
      }),
    }),
    defineField({ ...seo, fields: [...seo.fields, imageField("image", "Immagine di condivisione")] }),
  ],
  preview: { prepare: () => ({ title: "Homepage" }) },
});
