# Studio Helpet (Sanity)

Studio standalone per i contenuti del sito [helpetapp-site](https://github.com/bsantoro2004/helpetapp-site).
Repository: [bsantoro2004/studio-](https://github.com/bsantoro2004/studio-) (clonarlo nella cartella `studio-helpet-website`, accanto a `helpetapp-site`).

- Progetto Sanity `roznv9d2` · dataset `production` (pubblico) e `staging` (privato)
- Online: **https://helpet.sanity.studio**
- In locale: `npm install` poi `npm run dev` → http://localhost:3333

## Cartelle

```
studio-helpet-website/        ← questo Studio
helpetapp-site/               ← sito Next.js (cartella sorella)
```

- `schemaTypes/documents/`: tipi di documento (articolo, piano, pagina di approfondimento, …)
- `schemaTypes/objects/`: oggetti riutilizzabili (FAQ, dato chiave, fonte, sezione)
- `schemaTypes/shared/fields.ts`: campi comuni (slug, SEO, bozza)
- `structure.ts`: menu dello Studio in italiano

## Comandi

| Comando | Cosa fa |
|---|---|
| `npm run dev` | Studio in locale |
| `npm run deploy` | Pubblica lo Studio su helpet.sanity.studio |
| `npm run schema:deploy` | Pubblica lo schema (per strumenti AI/MCP) |
| `npm run typegen` | Genera i tipi TypeScript in `../helpetapp-site/sanity.types.ts` |

Dopo ogni modifica agli schemi: `npm run deploy` e `npm run typegen`.

## CORS

Su sanity.io/manage → API → CORS origins, con "Allow credentials":
`http://localhost:3000`, `https://helpetapp.com` e l'indirizzo dello staging.
