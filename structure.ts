import type { StructureResolver } from "sanity/structure";

/** Menu dello Studio, organizzato come il sito. */
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Contenuti Helpet")
    .items([
      S.listItem().title("⚙️ Impostazioni del sito").id("siteSettings")
        .child(S.document().schemaType("siteSettings").documentId("siteSettings").title("Impostazioni del sito")),
      S.divider(),
      S.listItem().title("🛡️ Assicurazione").child(
        S.list().title("Assicurazione").items([
          S.listItem().title("Pagine di approfondimento").child(
            S.documentList().title("Pagine assicurazione").schemaType("topicPage")
              .filter('_type == "topicPage" && path match "/assicurazione-cane-gatto*"').defaultOrdering([{ field: "path", direction: "asc" }])),
          S.documentTypeListItem("plan").title("Piani START / CARE / FULL"),
          S.documentTypeListItem("legalDocument").title("Documenti precontrattuali"),
        ])),
      S.listItem().title("📱 App").child(
        S.documentList().title("Pagine app").schemaType("topicPage").filter('_type == "topicPage" && path match "/app*"')),
      S.listItem().title("📰 Blog").child(
        S.list().title("Blog").items([
          S.documentTypeListItem("post").title("Articoli"),
          S.documentTypeListItem("category").title("Categorie"),
        ])),
      S.documentTypeListItem("glossaryTerm").title("📖 Glossario"),
      S.documentTypeListItem("breed").title("🐕 Razze"),
      S.documentTypeListItem("structure").title("📍 Strutture convenzionate"),
      S.divider(),
      S.listItem().title("⭐ Fiducia").child(
        S.list().title("Fiducia").items([
          S.documentTypeListItem("review").title("Recensioni"),
          S.documentTypeListItem("award").title("Premi"),
          S.documentTypeListItem("author").title("Autori e revisori"),
        ])),
      S.documentTypeListItem("faq").title("❓ FAQ"),
      S.documentTypeListItem("emailTemplate").title("✉️ Email automatiche"),
    ]);

/** Tipi che non si creano dal pulsante "+" (singleton o legati al codice). */
export const NO_CREATE = new Set(["siteSettings", "topicPage"]);
