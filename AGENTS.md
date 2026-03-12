# Great Reads

Book tracking web application built with SvelteKit, Bun, Prisma, and SQLite.

## Commands

- `bun run dev` - Start development server
- `bun run build` - Build for production
- `bun run preview` - Preview production build
- `bunx prisma migrate dev` - Run database migrations
- `bunx prisma generate` - Generate Prisma client
- `bunx prisma studio` - Open Prisma Studio

## Stack

- **Runtime**: Bun
- **Framework**: SvelteKit + TypeScript
- **Auth**: Auth.js with Google OAuth
- **Database**: SQLite + Prisma ORM
- **Styling**: Tailwind CSS v4
- **Book API**: Open Library
- **PWA**: @vite-pwa/sveltekit (view-only offline)
- **Deployment**: Fly.io

## Project Structure

```
src/
├── auth.ts                    # Auth.js configuration
├── hooks.server.ts            # Server hooks
├── app.css                    # Global styles (Tailwind)
├── app.d.ts                   # Type declarations
├── generated/prisma/          # Prisma generated client
├── lib/
│   └── server/
│       ├── db.ts              # Prisma client singleton
│       ├── prisma.ts          # Prisma exports
│       └── openlibrary.ts     # Open Library API client
└── routes/
    ├── +layout.svelte         # Root layout
    ├── +layout.server.ts      # Session loading
    └── +page.svelte           # Home page
```

## Environment Variables

Copy `.env.example` to `.env` and configure:

- `DATABASE_URL` - SQLite database path
- `AUTH_SECRET` - Auth.js secret (generate with `openssl rand -base64 32`)
- `AUTH_GOOGLE_ID` - Google OAuth client ID
- `AUTH_GOOGLE_SECRET` - Google OAuth client secret
