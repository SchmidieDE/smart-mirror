# Smart Mirror

A modern Smart Mirror dashboard built with Next.js, Supabase, and deployed on Vercel.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Database:** Supabase (PostgreSQL)
- **ORM:** Prisma
- **Styling:** Tailwind CSS 4
- **Auth:** Supabase Auth
- **Hosting:** Vercel
- **Icons:** lucide-react

## Getting Started

1. Clone the repo
2. Copy `.env.example` to `.env` and fill in your Supabase credentials
3. Run `npx prisma generate` to generate the Prisma client
4. Run `npx prisma db push` to sync the schema with your Supabase database
5. Run `npm run dev` to start the dev server

## Environment Variables

Set these in your Vercel project settings:

- `NEXT_PUBLIC_SUPABASE_URL` - Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Your Supabase anonymous key
- `DATABASE_URL` - Supabase connection pooler URL (port 6543)
- `DIRECT_URL` - Supabase direct connection URL (port 5432)
