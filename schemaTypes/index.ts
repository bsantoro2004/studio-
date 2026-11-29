import { homepage } from "./documents/homepage";
import { partner } from "./documents/partner";
// Tutti i tipi registrati nello Studio. Creare il file non basta: va aggiunto qui.
import { faqItem } from "./objects/faq-item";
import { keyFact } from "./objects/key-fact";
import { source } from "./objects/source";
import { pageSection } from "./objects/page-section";
import { siteSettings } from "./documents/site-settings";
import { topicPage } from "./documents/topic-page";
import { post } from "./documents/post";
import { category } from "./documents/category";
import { author } from "./documents/author";
import { review } from "./documents/review";
import { award } from "./documents/award";
import { plan } from "./documents/plan";
import { faq } from "./documents/faq";
import { structure } from "./documents/structure";
import { glossaryTerm } from "./documents/glossary-term";
import { breed } from "./documents/breed";
import { legalDocument } from "./documents/legal-document";
import { emailTemplate } from "./documents/email-template";
import { shelter } from "./documents/shelter";
import { adoptableAnimal } from "./documents/adoptable-animal";

export const schemaTypes = [
  // oggetti
  faqItem, keyFact, source, pageSection,
  // documenti
  homepage, partner, siteSettings, topicPage, post, category, author, review, award, plan, faq, structure, glossaryTerm, breed, legalDocument, emailTemplate, shelter, adoptableAnimal,
];
