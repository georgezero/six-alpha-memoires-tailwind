# six-alpha-memoires-tailwind

Tailwind migration track for **Six Alpha Memoires**.

This repo keeps all existing app behavior (demo mode, auth mode, memoire/comment/reaction flows) while moving UI structure to Tailwind utility classes, with a small compatibility layer in `public/app.css`.

## What This App Does

`Memoires` is a graduation/social wall app with two modes:

1. Demo mode (guest/local)
- No sign-in required.
- Uses browser `localStorage` only.
- Seeds fake memoires/comments/reactions so the wall is populated immediately.
- Supports add/edit/delete memoires, react, comment, and view detail routes.

2. Member mode (Neon-backed)
- Sign in / create account via Neon Auth (proxied through Hono routes).
- Invite-gated posting flow.
- Profile editing and access gating.
- Supports memoire CRUD, comments, multi-emoji reactions, and moderation/report endpoints.

## Core Functions

- **Memoire feed** with load-more windowing.
- **Memoire detail routes** for demo and non-demo.
- **Reactions** with emoji counts (`heart`, `laugh`, `fire`, `clap`, `cry`, `cap`).
- **Comment threads** on each memoire.
- **Profile management** (display name, bio, social links, avatar URL).
- **Guest demo composer** with preview + local persistence.
- **Admin/report moderation paths** in non-demo mode.

## Tailwind Migration Summary

Migration goal: convert the UI from custom class-driven CSS to Tailwind utilities while preserving behavior and DOM hooks.

Current status:
- Tailwind CDN bootstrapped in server templates.
- Major template structures migrated to utility classes (`src/templates.ts`).
- Demo-rendered card markup in `public/app.js` also migrated.
- Existing visual style retained with a focused brand/compatibility layer in `public/app.css`.
- Interaction parity maintained, including mobile/iPhone fixes for card action menus.

Design approach:
- Tailwind for layout, spacing, typography, and reusable UI primitives.
- Keep bespoke visual polish (brand gradients, nuanced tones, transition states) in CSS.
- Preserve IDs/data attributes used by HTMX and JS; avoid breaking route behavior.

Reference plan: [`TAILWIND_MIGRATION_PLAN.md`](./TAILWIND_MIGRATION_PLAN.md)

## Tech Stack

- **Runtime/server**: Hono + `@hono/node-server`
- **Rendering**: server HTML templates + HTMX + vanilla JS
- **Styling**: Tailwind (CDN) + scoped CSS compatibility layer
- **Database**: Neon Postgres + Drizzle ORM
- **Auth**: Neon Auth (proxied through app)
- **Language**: TypeScript

## Project Layout

- `src/index.ts` - routes and app wiring
- `src/templates.ts` - server-rendered HTML templates
- `src/lib/app.ts` - app/domain logic and DB operations
- `src/lib/auth.ts` - auth/session proxy integration
- `src/db/schema.ts` - Drizzle schema
- `public/app.js` - frontend interactions (demo + member UI behavior)
- `public/app.css` - brand + compatibility styling layer
- `drizzle/*.sql` - SQL migrations

## Main Routes

- `/` or `/memoires` - main wall
- `/memoires/new` - new memoire
- `/memoires/view/:id` - memoire detail
- `/memoires/:id/edit` / `/memoires/:id/delete`
- `/profile`
- `/demo`
- `/demo/add`
- `/demo/view/:id`
- `/demo/:id/edit` / `/demo/:id/delete`

## Key API / HTMX Endpoints

- `POST /api/posts`
- `POST /api/posts/:id/comments`
- `POST /api/posts/:id/reactions`
- `POST /api/profile`
- `POST /api/invite/redeem`
- `POST /api/reports`
- `POST /api/admin/moderation/:targetType/:targetId`

Auth:
- `POST /auth/sign-up`
- `POST /auth/sign-in`
- `POST /auth/sign-out`
- `GET /auth/callback`
- `GET|POST|OPTIONS /api/auth/*` (proxy)

## Demo Mode Data Notes

Local keys:
- `six-alpha-demo-posts`
- `six-alpha-demo-profile`

Compatibility keys auto-migrated from older naming:
- `stuy-six-demo-posts`
- `stuy-six-demo-profile`

## Local Development

1. Install
```bash
npm install
```

2. Configure env
- Copy `.env.example` to `.env`
- Set at minimum:
  - `DATABASE_URL`
  - `NEON_AUTH_BASE_URL`
  - `NEON_AUTH_COOKIE_SECRET`
  - `APP_URL`
  - `PORT`
  - `ADMIN_EMAIL_ALLOWLIST`
  - `CLASS_INVITE_CODES`

3. Run DB migrations
```bash
npm run db:migrate
```

4. Start dev server
```bash
npm run dev
```

5. Type check
```bash
npm run check
```

## Tunnel Note

If you run through Cloudflare Tunnel, keep `APP_URL` aligned with your public hostname.
For this environment we used hostname:
- `six-alpha-memoires.fff.ad`

## Migration Philosophy

- Preserve behavior first.
- Migrate visuals incrementally.
- Keep Tailwind-first templates and only minimal custom CSS where it adds real value.
- Verify on desktop and iPhone for interaction parity.
