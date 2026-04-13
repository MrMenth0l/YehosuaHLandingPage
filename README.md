# Yehosua Hercules Personal Site

Dark-first bilingual personal site built with Next.js, TypeScript, and MDX.

## Routes

- `/en` and `/es` for the localized landing pages
- `/[locale]/projects` for the project index
- `/[locale]/projects/[slug]` for MDX-backed case studies
- `/[locale]/resume` for the structured web resume with PDF preview and download
- `/[locale]/contact` for direct contact links plus the inquiry capture form

## Development

```bash
npm install
npm run dev
```

## Inquiry Capture

The contact form writes to Postgres when one of these environment variables is present:

- `POSTGRES_URL_NON_POOLING`
- `POSTGRES_URL`
- `DATABASE_URL`

The table is created automatically on the first successful submission.

## Production checks

```bash
npm run lint
npm run build
```

## Deploy

This app is set up for preview deployment on Vercel. Add the Postgres connection string in the Vercel project settings before relying on the inquiry form in preview or production.
