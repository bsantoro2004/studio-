import type { StructureBuilder, StructureResolver } from "sanity/structure";

/** Pagine dell'architettura filtrate per indirizzo (i testi; indirizzi e gerarchia sono nel codice del sito). */
const pagesAt = (S: StructureBuilder, title: string, prefix: string) =>
  S.listItem().title(title).child(
    S.documentList().title(title).schemaType("topicPage")
      .filter('_type == "topicPage" && path match $p').params({ p: `${prefix}*` })
      .defaultOrdering([{ field: "path", direction: "asc" }]),
  );

/** Menu dello Studio: i due siti separati, come nella struttura decisa il 27/11/2026. */
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Contenuti Helpet")
    .items([
      S.listItem().title("⚙️ Impostazioni del sito").id("siteSettings")
        .child(S.document().schemaType("siteSettings").documentId("siteSettings").title("Impostazioni del sito")),
      S.divider(),

      // ───────── helpetapp.com ─────────
      S.listItem().title("🌐 helpetapp.com").child(
        S.list().title("helpetapp.com").items([
          pagesAt(S, "📱 App", "/app"),
          S.listItem().title("📍 Servizi").child(
            S.list().title("Servizi").items([
              pagesAt(S, "Pagina Servizi", "/servizi"),
              S.documentTypeListItem("structure").title("Strutture convenzionate"),
            ])),
          S.listItem().title("🏡 Adozioni").child(
            S.list().title("Adozioni").items([
              S.listItem().title("Da approvare").child(
                S.documentList().title("Da approvare").filter('_type in ["adoptableAnimal", "shelter"] && approved != true')),
              S.documentTypeListItem("adoptableAnimal").title("Animali in adozione"),
              S.documentTypeListItem("shelter").title("Rifugi partner"),
              pagesAt(S, "Pagine Adozioni", "/adozioni"),
            ])),
          S.listItem().title("🛡️ Assicurazioni (broker)").child(
            S.list().title("Assicurazioni").items([
              pagesAt(S, "Pagine Assicurazioni e RC professionale", "/assicurazioni"),
            ])),
          pagesAt(S, "🤝 Per le strutture", "/per-le-strutture"),
          S.listItem().title("📰 Blog").child(
            S.list().title("Blog").items([
              S.documentTypeListItem("post").title("Articoli"),
              S.documentTypeListItem("category").title("Categorie"),
            ])),
          S.documentTypeListItem("breed").title("🐕 Razze"),
          S.listItem().title("⭐ Fiducia").child(
            S.list().title("Fiducia").items([
              S.documentTypeListItem("review").title("Recensioni"),
              S.documentTypeListItem("award").title("Premi"),
              S.documentTypeListItem("author").title("Autori e revisori"),
            ])),
        ])),

      // ───────── helpetservizi.it ─────────
      S.listItem().title("🐾 helpetservizi.it").child(
        S.list().title("helpetservizi.it").items([
          pagesAt(S, "Assicurazione cane e gatto e approfondimenti", "/assicurazione-cane-gatto"),
          S.documentTypeListItem("plan").title("Piani START / CARE / FULL"),
          S.documentTypeListItem("legalDocument").title("Documenti precontrattuali"),
          S.documentTypeListItem("glossaryTerm").title("📖 Glossario"),
          S.documentTypeListItem("emailTemplate").title("✉️ Email automatiche"),
        ])),
      S.divider(),
      S.documentTypeListItem("faq").title("❓ FAQ (entrambi i siti)"),
    ]);

/** Tipi che non si creano dal pulsante "+" (singleton o legati al codice). */
export const NO_CREATE = new Set(["siteSettings", "topicPage"]);
