# NextGen Campus Hub

Modern Student Information & Campus Management Platform MVP built with:
- Next.js App Router (JavaScript)
- Tailwind CSS + shadcn UI
- Supabase Auth + Postgres + RLS

## Quick Start

```bash
npm install
cp .env.local.example .env.local
npm run dev
```

Set these variables in `.env.local`:

```bash
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Database

SQL migrations are in `supabase/migrations`:
- `20260314133000_initial_schema.sql` (tables + RLS)
- `20260314133500_seed_data.sql` (seed dataset)
- `20260314212000_realistic_module_seed_refresh.sql` (realistic cross-module operational dataset)
- `20260314214500_realistic_data_compact_seed.sql` (compact idempotent realistic seed refresh)

Apply these to your Supabase project in order.

## Build Validation

```bash
npm run lint
npm run build
```

Both commands pass in this workspace.

## App Routes

- `/login`, `/signup`
- `/student/dashboard`, `/student/courses`, `/student/grades`, `/student/finance`, `/student/documents`, `/student/planning`, `/student/calendar`
- `/faculty/dashboard`, `/faculty/grades`, `/faculty/attendance`
- `/admin/dashboard`, `/admin/reports`, `/admin/courses`, `/admin/scheduling`, `/admin/students`, `/admin/documents`, `/admin/waitlist`, `/admin/transfer-credits`, `/admin/financial-aid`, `/admin/calendar`, `/admin/compliance`, `/admin/data-tools`
- API gateway routes: `/api/[resource]`, `/api/reports`, `/api/admin/export`, `/api/admin/audit`

## Notes

- Middleware enforces role-based route access when Supabase env variables are configured.
- Forms use React Hook Form + shared Zod schemas with server-action validation.
