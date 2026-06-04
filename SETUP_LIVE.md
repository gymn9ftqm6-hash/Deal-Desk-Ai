# DealDesk AI Live Setup

This project is now ready for:

- GitHub source control
- Supabase Auth
- Supabase Postgres + RLS
- Supabase Storage for deal documents

## What has already been done locally

- Git repo initialized
- Supabase-ready schema prepared in `supabase/schema.sql`
- Initial migration placeholder added in `supabase/migrations/20260604123000_initial_schema.sql`
- Auth-protected app routes added
- User-scoped deals and document upload flow added

## Step 1: Create the GitHub repo

In GitHub:

1. Create a new repo named `dealdesk-ai` or similar.
2. Do not add a README, `.gitignore`, or license from GitHub since the project already has those files locally.
3. Copy the repo URL.

Then in this project run:

```bash
git remote add origin <YOUR_GITHUB_REPO_URL>
git add .
git commit -m "Initial DealDesk AI MVP foundation"
git branch -M main
git push -u origin main
```

If you want, I can do the local git add/commit part for you after you give me the repo URL.

## Step 2: Create or choose your Supabase project

In Supabase:

1. Create a new project or open an existing one.
2. Go to `Project Settings -> API`.
3. Copy:
   - `Project URL`
   - `anon public key`
   - `service_role key`

## Step 3: Add local env vars

Create `.env.local` with:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
SUPABASE_STORAGE_BUCKET=deal-documents
NEXT_PUBLIC_APP_URL=http://localhost:3001
```

Important:

- Never commit `.env.local`
- Never commit `SUPABASE_SERVICE_ROLE_KEY`

## Step 4: Apply the SQL schema

In Supabase SQL Editor:

1. Open a new query.
2. Paste the contents of `supabase/schema.sql`.
3. Run it.

This creates:

- app tables
- indexes
- trigger for `updated_at`
- row level security policies
- storage bucket and storage policies

## Step 5: Enable Auth

In Supabase Auth:

1. Go to `Authentication -> Providers -> Email`
2. Enable Email provider
3. Enable password sign-in
4. Decide whether email confirmation should be on or off for your testing

For faster local testing, you may want email confirmation off at first.

## Step 6: Restart the app

```bash
npm run dev -- --port 3001
```

Then open:

- `http://localhost:3001/auth/sign-in`

## Step 7: Test the live flow

1. Create an account
2. Sign in
3. Create a new deal
4. Open the deal
5. Upload a document

Expected result:

- the user is created in Supabase Auth
- the profile is upserted into `public.users`
- the deal is stored in `public.deals`
- client names are stored in `public.deal_parties`
- checklist/timeline tasks are stored in `public.tasks`
- uploaded files are stored in the `deal-documents` bucket
- document metadata is stored in `public.documents`

## Step 8: Recommended next improvements

After live setup, the next best tasks are:

1. Editable deal update flow
2. Task status editing
3. Real AI extraction persistence
4. Better document OCR/extraction pipeline
5. Brokerage/team roles
