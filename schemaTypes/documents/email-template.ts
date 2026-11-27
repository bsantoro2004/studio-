import { defineArrayMember, defineField, defineType } from "sanity";

export const emailTemplate = defineType({
  name: "emailTemplate", title: "Testo email automatica", type: "document",
  fields: [
    defineField({ name: "key", title: "Momento di invio", type: "string", options: { list: [
      { title: "Dopo \"Accetto\"", value: "conferma-richiesta" },
      { title: "Preventivo pronto (vendita a distanza)", value: "preventivo" },
      { title: "Dopo i PIN: istruzioni firma", value: "firma" },
      { title: "Dopo la firma: pagamento", value: "pagamento" },
      { title: "Promemoria 24 ore", value: "promemoria-24h" },
      { title: "Promemoria 72 ore", value: "promemoria-72h" },
      { title: "Polizza emessa", value: "polizza-emessa" },
    ] }, validation: (r) => r.required() }),
    defineField({ name: "subject", title: "Oggetto", type: "string", validation: (r) => r.required() }),
    defineField({ name: "body", title: "Testo", type: "array", of: [defineArrayMember({ type: "block" })], description: "Variabili disponibili: {nome}, {animale}, {piano}, {prezzo}, {link}." }),
    defineField({ name: "approvedByVittoria", title: "Approvato da Vittoria", type: "boolean", initialValue: false }),
    defineField({ name: "approvedOn", title: "Data approvazione", type: "date" }),
  ],
  preview: { select: { title: "subject", subtitle: "key", ok: "approvedByVittoria" }, prepare: ({ title, subtitle, ok }) => ({ title, subtitle: `${ok ? "✓ Approvato · " : "Da approvare · "}${subtitle}` }) },
});
