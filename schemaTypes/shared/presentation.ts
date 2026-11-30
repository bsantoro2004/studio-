import { defineArrayMember, defineField } from "sanity";

export const sectionTitle = defineField({ name: "title", title: "Titolo", type: "string" });
export const sectionText = defineField({ name: "text", title: "Testo", type: "text", rows: 3 });

export const linkFields = [
  defineField({ name: "label", title: "Etichetta", type: "string", validation: (r) => r.required() }),
  defineField({
    name: "href", title: "Destinazione", type: "string",
    description: "Percorso interno (es. /app) o URL completo (https://…).",
    validation: (r) => r.required().custom((value) =>
      !value || /^(?:\/(?![\/\\])|https?:\/\/[^\s/])/i.test(value) && !/[\s\\]/.test(value)
        ? true : "Usa un percorso interno o un URL HTTP(S) valido."),
  }),
  defineField({
    name: "trackingId", title: "Codice di tracciamento", type: "string",
    description: "Identificativo stabile del pulsante per GA4 (es. hero_app), dalla matrice CTA. Solo lettere minuscole, numeri e _.",
    validation: (r) => r.regex(/^[a-z0-9_]+$/, { name: "snake_case" }).max(40),
  }),
];

export const linkField = (name: string, title: string) =>
  defineField({ name, title, type: "object", fields: linkFields });

export const linksField = (name: string, title: string) =>
  defineField({ name, title, type: "array", of: [defineArrayMember({ type: "object", fields: linkFields })] });

export const imageField = (name: string, title: string) =>
  defineField({
    name, title, type: "image",
    options: { hotspot: true },
    fields: [defineField({ name: "alt", title: "Testo alternativo", type: "string" })],
  });
