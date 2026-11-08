
# Slice Enterprises Website

This is the marketing site and property portal for Slice Enterprises. It is a multi-division experience with pages for verified real estate listings, the Kreatives Hub, Vision Web Builders, and core brand content.

The app is built with React + Vite, styled with Tailwind, and uses SheetDB for live property data. Contact and inquiry forms are wired to Formspree.

## What you can do

- Browse and filter verified real estate listings
- View detailed property pages with media, amenities, and investment metrics
- Submit inquiries or service requests from multiple divisions

## Getting started

1) Install dependencies

```bash
npm install
```

2) Create your environment file

```bash
cp .env.sample .env
```

3) Start the dev server

```bash
npm run dev
```

Open the local URL shown in the terminal.

## Environment variables

These are read by Vite at build time.

| Variable | Purpose |
| --- | --- |
| VITE_SHEET_API_URL | SheetDB API endpoint for property data |
| VITE_FORMSPREE_CONTACT_ID | Contact form Formspree ID |
| VITE_FORMSPREE_PARTNER_ID | Partnership form Formspree ID |
| VITE_FORMSPREE_VWB_ID | Vision Web Builders form Formspree ID |
| VITE_FORMSPREE_KREATIVES_ID | Kreatives Hub form Formspree ID |
| VITE_FORMSPREE_PROPERTY_ID | Property inquiry form Formspree ID |

## Scripts

- `npm run dev` - start local dev server
- `npm run build` - production build (runs image optimization + sitemap generation first)
- `npm run images:optimize` - optimize images via Sharp
- `npm run sitemap:generate` - generate sitemap

## Data and content

- Property data is fetched from SheetDB using `VITE_SHEET_API_URL`.
- Static assets live in the `public` folder.

## Deployment

This project is Vercel-ready. The `vercel.json` rewrite supports client-side routing.
  
## GoalJar executive demo

The simulated savings demo is packaged at `/goaljar/`. Its independently buildable source and documentation are in [tools/goaljar-demo](tools/goaljar-demo/README.md); the verified static export is in `public/goaljar/`. The parent app and its existing data integrations are unchanged.

- [Architecture and demo limitations](tools/goaljar-demo/docs/ARCHITECTURE.md)
- [Brand assets and starter cleanup](tools/goaljar-demo/docs/BRANDING.md)
- [Build, deployment, DNS and rollback](tools/goaljar-demo/docs/DEPLOYMENT.md)

Verification: eight rule tests and Next.js static production build passed. Desktop/mobile visual acceptance remains outstanding. The intended `sliceenterprises.site` domain needs DNS/project verification before a live URL can be claimed. No internal commercial, legal or financial documents are included.
