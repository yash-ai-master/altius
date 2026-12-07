# Altius Academy

Altius is a Next.js learning platform for 11+ and Year 6 SATs preparation. This folder is a clean snapshot of the current project source.

## Run it locally

1. Install Node.js (LTS) and PostgreSQL.
2. Open a terminal in this folder and run `npm install`.
3. Copy `.env.example` to `.env.local` and fill in the values for your own database and services. Never commit `.env.local`.
4. Set up the database schema with `npx prisma db push`.
5. Load the curated maths practice sets with `npm run db:seed:questions`.
6. Start the app with `npm run dev -- --port 3001` and open `http://localhost:3001`.

The app uses Prisma/PostgreSQL, NextAuth, Stripe, and GoCardless. The relevant credentials are not included in this repository. Create or obtain your own service credentials and add them only to `.env.local` locally or to Vercel Environment Variables for a deployment.

## Useful commands

- `npm run dev -- --port 3001` — development server
- `npm run build` — production build
- `npm run lint` — lint source files
- `npx prisma db push` — apply the Prisma schema to the configured database
- `npm run db:seed:questions` — safely add or refresh the supplied practice sets

The curated question sets cover number operations and place value, hard number sequences, factors and multiples, algebra and number machines, fractions and decimals, and ratios and percentages. The question seeder only upserts these sets; it does not clear questions, attempts, or saved answers.

## Project map

- `src/app` — pages, API routes, dashboard and parent areas
- `src/components` — shared interface components
- `src/lib` — authentication, teaching content, question generation and utilities
- `prisma` — database schema and seed script
- `Altius_100_Algebra_Geometry_Word_Problems.docx` — the review document created for the new algebra/geometry questions

## Publishing

The Git repository is intended to be private. Once it is connected to GitHub, it can be linked to the existing Vercel project so pushes to the production branch can trigger deployments. Keep every API key and database password in Vercel's environment settings, never in source files.
