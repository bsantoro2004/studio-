import { defineCliConfig } from "sanity/cli";

export default defineCliConfig({
  api: { projectId: "roznv9d2", dataset: "production" },
  /** Studio pubblicato su https://helpet.sanity.studio */
  studioHost: "helpet",
  deployment: { autoUpdates: true, appId: "cy40whovylyz9wt3k4bpnckk" },
  /**
   * TypeGen: legge le query GROQ dell'app (cartella sorella helpetapp-site)
   * e genera i tipi TypeScript in helpetapp-site/sanity.types.ts.
   */
  typegen: {
    enabled: true,
    path: "../helpetapp-site/src/**/*.{ts,tsx,js,jsx}",
    schema: "schema.json",
    generates: "../helpetapp-site/sanity.types.ts",
    overloadClientMethods: true,
  },
});
