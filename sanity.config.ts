import { visionTool } from "@sanity/vision";
import { defineConfig, type DocumentActionComponent, type Template } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./schemaTypes";
import { NO_CREATE, structure } from "./structure";

/**
 * Sanity Studio di Helpet (standalone), pubblicato su https://helpet.sanity.studio
 * Due spazi di lavoro sullo stesso progetto:
 * - Produzione → dataset "production" (sito pubblico helpetapp.com)
 * - Staging    → dataset "staging", privato (sito di test)
 */
const projectId = "roznv9d2";
const apiVersion = "2026-11-01";

const common = {
  projectId,
  schema: {
    types: schemaTypes,
    // Impostazioni e pagine dell'architettura non si creano da zero: esistono già.
    templates: (prev: Template[]) => prev.filter((t) => !NO_CREATE.has(t.schemaType)),
  },
  document: {
    // I singleton non si possono duplicare né eliminare.
    actions: (prev: DocumentActionComponent[], ctx: { schemaType: string }) =>
      ["siteSettings", "homepage"].includes(ctx.schemaType) ? prev.filter((a) => !["duplicate", "delete", "unpublish"].includes(a.action ?? "")) : prev,
  },
  plugins: [structureTool({ structure }), visionTool({ defaultApiVersion: apiVersion })],
};

export default defineConfig([
  { ...common, name: "production", title: "Helpet – Produzione", dataset: "production", basePath: "/production" },
  { ...common, name: "staging", title: "Helpet – Staging (test)", dataset: "staging", basePath: "/staging" },
]);
