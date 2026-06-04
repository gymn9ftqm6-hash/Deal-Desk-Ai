# DealDesk AI

DealDesk AI is a mobile-first transaction coordination assistant for BC Realtors. It helps agents organize deal paperwork, generate checklists, surface potential issues, draft emails, and track critical dates.

Important: AI outputs are drafts only. Realtors remain responsible for verifying accuracy and reviewing all materials with their managing broker and/or lawyer before use.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Supabase
- OpenAI-ready API architecture

## Quick Start

1. Install dependencies:

```bash
npm install
```

2. Copy env vars:

```bash
cp .env.example .env.local
```

3. Start the dev server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000)

## Database

Run the SQL in `supabase/schema.sql` in your Supabase project.

## Current MVP Notes

- UI and flows are fully scaffolded.
- Supabase and OpenAI are wired for easy connection later.
- The current app uses seeded mock data and mock AI responses when external services are not configured.
