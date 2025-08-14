# MACON Office Web (Frontend)

Web-based Office Interface (React + Vite + TypeScript + Tailwind + Supabase Auth).
Authenticates users, then talks to the Office API.

## Quick Start

```bash
pnpm i   # or npm i / yarn
cp .env.example .env
pnpm dev
```

## Build/Preview

```bash
pnpm build
pnpm preview
```

## Environment

Create `.env`:

- `VITE_API_BASE` — Office API base URL
- `VITE_SUPABASE_URL` — Supabase project URL
- `VITE_SUPABASE_ANON_KEY` — Supabase anon key

## Deploy

- Static hosting (Netlify/Vercel/Cloudflare/Pages). Set `VITE_API_BASE` to your Office API URL.
