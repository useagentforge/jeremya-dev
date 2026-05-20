# jeremya.dev

Personal website and freelance consulting portfolio for Jeremy Anstey — full-stack developer based in Doncaster, England.

## Stack

- **Frontend:** React 19 + TypeScript + Tailwind v4 + Shadcn/ui
- **Backend:** Supabase (contact form, portfolio CMS)
- **Build:** Vite v6
- **Routing:** React Router v7
- **Hosting:** Vercel

## Features

- Hero section
- Services overview
- Portfolio / project showcase
- Testimonials
- Contact form (persisted to Supabase)

## Getting Started

```bash
npm install
cp .env.example .env.local
# Fill in your Supabase credentials in .env.local
npm run dev
```

## Environment Variables

See `.env.example` for required variables:

```
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview production build |
| `npm run test` | Run unit tests (Vitest) |
| `npm run test:e2e` | Run e2e tests (Playwright) |

## Contact

- **Email:** info@nineten.co.uk
- **Web:** https://jeremya.dev
