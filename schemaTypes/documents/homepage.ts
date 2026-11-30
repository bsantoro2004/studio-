import { defineArrayMember, defineField, defineType } from "sanity";
import { ctaText } from "../shared/fields";
import { imageField, linkField, sectionText, sectionTitle } from "../shared/presentation";

const visible = defineField({ name: "visible", title: "Visibile", type: "boolean", initialValue: true, description: "Spento = la sezione non compare sul sito, ma i contenuti restano salvati." });
const eyebrow = defineField({ name: "eyebrow", title: "Piccolo titolo introduttivo", type: "string", validation: (r) => r.max(60) });
const BACKGROUNDS = [
  { title: "Predefinito", value: "default" },
  { title: "Bianco", value: "bianco" },
  { title: "Menta chiaro", value: "menta" },
  { title: "Verde prato", value: "verde" },
  { title: "Verde scuro", value: "verde-scuro" },
  { title: "Cielo (giallo)", value: "cielo" },
];
const background = defineField({ name: "background", title: "Sfondo", type: "string", options: { list: BACKGROUNDS, layout: "radio", direction: "horizontal" }, initialValue: "default" });
const layout = (list: { title: string; value: string }[]) =>
  defineField({ name: "layout", title: "Variante grafica", type: "string", options: { list, layout: "radio" }, initialValue: list[0].value });
const images = (title: string, max: number) =>
  defineField({ name: "images", title, type: "array", of: [defineArrayMember({ type: "image", options: { hotspot: true }, fields: [defineField({ name: "alt", title: "Testo alternativo", type: "string" })] })], options: { layout: "grid" }, validation: (r) => r.max(max) });
const image = imageField("image", "Immagine");
const primary = linkField("primary", "CTA principale");
const secondary = linkField("secondary", "CTA secondaria");
const storeBadges = defineField({ name: "showStores", title: "Mostra i badge degli store", type: "boolean", initialValue: true });

const note = defineField({ name: "note", title: "Microcopy / nota sotto i pulsanti", type: "text", rows: 2, description: "Testo breve di servizio o di trasparenza (es. \"Disponibile per iOS e Android\")." });

const cards = (title: string) => defineField({
  name: "cards", title, type: "array",
  description: "Lascia vuoto per usare gli elementi già presenti sul sito.",
  of: [defineArrayMember({
    type: "object",
    fields: [
      defineField({ name: "eyebrow", title: "Etichetta (es. Organizzare)", type: "string", validation: (r) => r.max(40) }),
      defineField({ ...sectionTitle, validation: (r) => r.required() }),
      sectionText, image, primary,
    ],
    preview: { select: { title: "title", media: "image" } },
  })],
});

/**
 * Ogni sezione ha i campi comuni (punto C della specifica del 29/11):
 * Visibile (enabled), Piccolo titolo (eyebrow), Titolo (heading), Testo (description),
 * Sfondo (background), Variante grafica (layout) e CTA principale (cta), più i campi specifici.
 */
function section(name: string, title: string, layouts: { title: string; value: string }[], fields: ReturnType<typeof defineField>[]) {
  return defineArrayMember({
    name, title, type: "object",
    fields: [visible, eyebrow, { ...sectionTitle, title: "Titolo della sezione" }, { ...sectionText, title: "Testo descrittivo" }, background, layout(layouts), ...fields, note],
    preview: {
      select: { subtitle: "title", visible: "visible", media: "image" },
      prepare: ({ subtitle, visible, media }) => ({ title, subtitle: visible === false ? "Nascosta" : subtitle, media }),
    },
  });
}

const sections = [
  section("hero", "Hero", [{ title: "Illustrata (cielo, sole e steccato)", value: "illustrata" }, { title: "Testo e immagine affiancati", value: "affiancata" }], [image, primary, secondary, storeBadges]),
  section("help", "Come possiamo aiutarti?", [{ title: "Percorso sul prato (strada centrale)", value: "percorso" }, { title: "Griglia di schede", value: "griglia" }], [
    cards("Percorsi"),
    defineField({
      name: "adoptions", title: "Animali in adozione", type: "object",
      fields: [visible, sectionTitle, primary],
    }),
  ]),
  section("app", "L’app Helpet", [{ title: "Funzionalità con schermate", value: "schermate" }, { title: "Fascia con immagine", value: "fascia" }], [
    image, primary, secondary,
    cards("Funzionalità"),
    images("Schermate dell’app", 4),
    defineField({
      name: "reviews", title: "Recensioni", type: "object",
      fields: [visible, sectionTitle, primary],
    }),
  ]),
  section("services", "Strutture e servizi", [{ title: "Icone delle categorie", value: "icone" }, { title: "Schede", value: "schede" }], [
    cards("Categorie"), primary, secondary,
    defineField({
      name: "recruitment", title: "Invito a diventare partner", type: "object",
      fields: [visible, sectionTitle, sectionText, primary],
    }),
  ]),
  section("insurance", "Consapevolezza assicurativa", [{ title: "Immagine a destra", value: "immagine-destra" }, { title: "Immagine a sinistra", value: "immagine-sinistra" }, { title: "Fascia senza immagine", value: "fascia" }], [image, cards("Punti (es. Spese veterinarie, Responsabilità civile)"), primary, secondary]),
  section("recognition", "Premi e Partner", [{ title: "Premi e partner affiancati", value: "affiancati" }, { title: "Solo loghi", value: "loghi" }], [
    image, cards("Loghi stampa"), primary, secondary,
    defineField({ name: "showAwards", title: "Mostra i premi", type: "boolean", initialValue: true }),
    defineField({
      name: "awards", title: "Premi in evidenza", type: "array",
      description: "Vuoto = tutti i premi (Fiducia → Premi).",
      of: [defineArrayMember({ type: "reference", to: [{ type: "award" }] })], validation: (r) => r.unique(),
    }),
    defineField({ name: "showPartners", title: "Mostra i partner", type: "boolean", initialValue: true }),
    defineField({ name: "showPress", title: "Mostra i loghi della stampa", type: "boolean", initialValue: true }),
    defineField({ name: "awardsTitle", title: "Titolo premi", type: "string" }),
    defineField({ name: "awardsText", title: "Testo premi", type: "text", rows: 2 }),
    defineField({ name: "partnersTitle", title: "Titolo partner", type: "string" }),
    defineField({ name: "partnersText", title: "Testo partner", type: "text", rows: 2 }),
    defineField({
      name: "partners", title: "Partner in evidenza", type: "array",
      description: "Seleziona e ordina i partner. A campo vuoto, il sito riutilizza l’elenco storico e gli eventuali dettagli dei documenti Partner.",
      of: [defineArrayMember({ type: "reference", to: [{ type: "partner" }] })],
      validation: (r) => r.unique(),
    }),
  ]),
  section("magazine", "Magazine", [{ title: "Tre schede", value: "schede" }, { title: "Elenco compatto", value: "elenco" }], [
    defineField({
      name: "posts", title: "Articoli in evidenza", type: "array", description: "Vuoto = gli ultimi articoli pubblicati.",
      of: [defineArrayMember({ type: "reference", to: [{ type: "post" }] })], validation: (r) => r.unique().max(6),
    }),
    defineField({ name: "count", title: "Quanti articoli mostrare", type: "number", initialValue: 3, validation: (r) => r.min(1).max(6).integer() }),
    linkField("allPosts", "Link a tutti gli articoli"),
    defineField({ name: "cardCta", title: "Testo del link su ogni articolo", type: "string", initialValue: "Leggi la guida" }),
    primary, secondary, ctaText]),
  section("download", "Download app", [{ title: "Fascia con i pulsanti", value: "fascia" }, { title: "Con immagine del telefono", value: "telefono" }], [image, images("Altre immagini", 3), primary, secondary, storeBadges]),
];

export const homepage = defineType({
  name: "homepage", title: "Homepage", type: "document",
  fields: [
    defineField({
      name: "sections", title: "Sezioni", type: "array",
      description: "Trascina le sezioni per riordinarle; usa Visibile per nasconderle. Ordine del layout clean: Hero, Come possiamo aiutarti?, L'app Helpet, Strutture e servizi (con l'invito alle strutture; seguono animali in adozione e recensioni se presenti), Consapevolezza assicurativa, Premi e Partner, Magazine, Download app.",
      of: sections,
      initialValue: ["hero", "help", "app", "services", "insurance", "recognition", "magazine", "download"]
        .map((name) => ({ _type: name, _key: name, visible: true })),
      validation: (r) => r.custom((value) => {
        const types = (value ?? []).flatMap((item) =>
          item && typeof item === "object" && "_type" in item ? [item._type] : [],
        );
        return new Set(types).size === types.length || "Aggiungi ogni sezione una sola volta.";
      }),
    }),
    defineField({
      name: "faqs", title: "Domande frequenti della homepage", type: "array",
      description: "Pubblicale solo se le risposte descrivono funzioni disponibili. Compaiono in pagina e nei dati strutturati FAQPage.",
      of: [defineArrayMember({ type: "faqItem" })],
    }),
    defineField({
      name: "seo", title: "Impostazioni SEO", type: "object", options: { collapsible: true, collapsed: false },
      fields: [
        defineField({ name: "title", title: "Titolo SEO (metaTitle, max 60 caratteri)", type: "string", validation: (r) => r.max(65) }),
        defineField({ name: "description", title: "Descrizione SEO (metaDescription, max 155 caratteri)", type: "text", rows: 2, validation: (r) => r.max(160) }),
        defineField({ name: "primaryKeyword", title: "Keyword principale", type: "string", description: "Da compilare dopo la validazione con Semrush." }),
        defineField({ name: "secondaryKeywords", title: "Keyword secondarie", type: "array", of: [defineArrayMember({ type: "string" })], options: { layout: "tags" } }),
        defineField({ name: "canonical", title: "URL canonico", type: "url", description: "Vuoto = https://helpetapp.com/" }),
        imageField("image", "Immagine di condivisione (ogImage, 1200×630)"),
        defineField({ name: "ogTitle", title: "Titolo di condivisione (ogTitle)", type: "string", description: "Vuoto = Titolo SEO." }),
        defineField({ name: "ogDescription", title: "Descrizione di condivisione (ogDescription)", type: "text", rows: 2, description: "Vuoto = Descrizione SEO." }),
        defineField({ name: "noIndex", title: "Non indicizzare (noIndex)", type: "boolean", initialValue: false, description: "Attivare solo per test: la homepage sparisce da Google." }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "Homepage" }) },
});
