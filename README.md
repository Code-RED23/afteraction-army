# GradComp

A crowdsourced salary transparency platform for grad school outcomes —
think "Levels.fyi for grad school." Alumni anonymously share base salary,
total compensation, and career details tied to their school, degree program,
and graduation year, and prospective students can browse, filter, and compare
that data.

## Features

- **Submit data** (`/submit`) — anonymous-first submission form covering
  school, degree type, field of study, graduation year, job title, company,
  industry, years of experience, location, and compensation (base salary,
  total comp, signing/relocation/annual bonus, equity). Optional `.edu` email
  adds a "verified" badge without exposing the address.
- **Browse & filter** (`/browse`) — filter by school, degree, field of study,
  industry, graduation year, company, and location; sort by total comp, base
  salary, or most recent; toggle between table and card views; paginated.
- **School profiles** (`/schools/[slug]`) — 25th/50th/75th percentile
  compensation stats, top employers, and top industries for each school.
- **Compare** (`/compare`) — stub for the upcoming side-by-side school
  comparison tool.

New submissions start in a `PENDING` state (shown with a "Pending review"
badge) and remain visible in `/browse`; only entries flagged or rejected
during moderation are hidden.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, TypeScript)
- [React 19](https://react.dev)
- [Tailwind CSS v4](https://tailwindcss.com) + [shadcn/ui](https://ui.shadcn.com) (new-york style)
- [Prisma](https://www.prisma.io) (Postgres provider)
- [Clerk](https://clerk.com) for auth
- [zod](https://zod.dev) + [react-hook-form](https://react-hook-form.com) for form validation

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Data layer

`DATABASE_URL` is not configured yet — copy `.env.example` to `.env` and fill
in Clerk/Supabase keys to enable auth, but salary data is currently served
from an in-memory mock store (`src/lib/data/salaries.ts`), seeded from
`src/lib/data/seed-data.ts`. New submissions are pushed into that store for
the lifetime of the dev server process.

`prisma/schema.prisma` and `prisma/seed.ts` already define the target
Postgres schema and seed script. Once `DATABASE_URL`/`DIRECT_URL` are set:

```bash
npm run db:generate   # prisma generate
npx prisma migrate dev
npm run db:seed        # tsx prisma/seed.ts
```

`getSalaryEntries`, `createSalaryEntry`, and friends in
`src/lib/data/salaries.ts` are written so they can be swapped for
Prisma-backed implementations with the same signatures.

## Scripts

- `npm run dev` — start the dev server (Turbopack)
- `npm run build` — production build
- `npm run lint` — ESLint
- `npm run db:generate` — `prisma generate`
- `npm run db:seed` — seed the Postgres database via Prisma
