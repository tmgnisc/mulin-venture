# Mulin Venture

Website for **Mulin Venture** — a biophilic design studio in Lalitpur, Nepal. Green roofs, living walls, landscape and rooftop greening, plant art workshops, garden maintenance, and green building rating.

Live site: https://www.mulinventure.com

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS 4
- Framer Motion, Radix UI, react-hook-form + Zod
- Nodemailer for the consultation form (`/api/consultation`)

## Develop

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build & lint

```bash
npm run build
npm run lint
```

## Deploy

Vercel Git integration — every merge to `main` deploys automatically to production.

## Structure

- `app/` — routes: home, about (+ founder), services (+ detail pages), products, blog, community, consultation, research
- `components/mulin/` — page sections and templates; service/product content lives in `service-page-data.ts` and `product-page-data.ts`
- `lib/blog-data.ts` — blog posts (hardcoded, no CMS)
- `lib/whatsapp.ts` — WhatsApp number and link helpers
- `public/` — photos and brand assets
