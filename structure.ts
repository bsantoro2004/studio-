import type { StructureBuilder, StructureResolver } from "sanity/structure";

/** Pagine dell'architettura filtrate per indirizzo (i testi; indirizzi e gerarchia sono nel codice del sito). */
const pagesAt = (S: StructureBuilder, title: string, ...paths: string[]) =>
  S.listItem().title(title).child(
    S.documentList().title(title).schemaType("topicPage")
      // percorso esatto oppure sottopagine (string::startsWith evita le ambiguità di "match")
      .filter('_type == "topicPage" && count($paths[@ == ^.path || string::startsWith(^.path, @ + "/")]) > 0').params({ paths })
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
          S.listItem().title("Homepage").id("homepage")
            .child(S.document().schemaType("homepage").documentId("homepage").title("Homepage")),
          pagesAt(S, "📱 App", "/app"),
          S.listItem().title("📍 Strutture").child(
            S.list().title("Strutture").items([
              pagesAt(S, "Pagine Strutture, Convenzioni, Diventa partner", "/servizi", "/convenzioni", "/diventa-partner"),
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
          S.listItem().title("🛡️ Assicurazioni").child(
            S.list().title("Assicurazioni").items([
              S.listItem().title("Guida assicurazione cane e gatto").child(
                S.documentList().title("Guida").schemaType("topicPage").filter('_type == "topicPage" && path == "/assicurazione-cane-gatto"')),
              pagesAt(S, "Assicurazioni (broker) e RC professionale", "/assicurazioni"),
            ])),
          S.listItem().title("📰 Magazine").child(
            S.list().title("Magazine").items([
              S.documentTypeListItem("post").title("Articoli"),
              S.documentTypeListItem("category").title("Categorie"),
            ])),
          S.documentTypeListItem("breed").title("🐕 Razze"),
          S.listItem().title("⭐ Fiducia").child(
            S.list().title("Fiducia").items([
              S.documentTypeListItem("review").title("Recensioni"),
              S.documentTypeListItem("award").title("Premi"),
              S.documentTypeListItem("partner").title("Partner"),
              S.documentTypeListItem("author").title("Autori e revisori"),
            ])),
        ])),

      // ───────── helpetservizi.it ─────────
      S.listItem().title("🐾 helpetservizi.it").child(
        S.list().title("helpetservizi.it").items([
          S.listItem().title("Vecchie pagine di approfondimento (da spostare nel Magazine)").child(
            S.documentList().title("Vecchie pagine").schemaType("topicPage")
              .filter('_type == "topicPage" && string::startsWith(path, "/assicurazione-cane-gatto/")')),
          S.documentTypeListItem("plan").title("Piani START / CARE / FULL"),
          S.documentTypeListItem("legalDocument").title("Documenti precontrattuali"),
          S.documentTypeListItem("glossaryTerm").title("📖 Glossario"),
          S.documentTypeListItem("emailTemplate").title("✉️ Email automatiche"),
        ])),
      S.divider(),
      S.documentTypeListItem("faq").title("❓ FAQ (entrambi i siti)"),
    ]);

/** Tipi che non si creano dal pulsante "+" (singleton o legati al codice). */
export const NO_CREATE = new Set(["siteSettings", "homepage", "topicPage"]);
