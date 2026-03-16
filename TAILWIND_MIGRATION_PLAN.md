# Six Alpha Memoires Tailwind Migration Plan

## Goal
Convert `six-alpha-memoires` styling from mostly custom CSS classes to Tailwind utilities, following the pattern already proven in `tennis-zero-six-alpha`:
- Tailwind via CDN in `src/templates.ts`
- utility classes in server-rendered templates
- keep a thin `public/app.css` layer for brand-specific effects and HTMX states

## Implementation Status (March 16, 2026)
- Completed: Tailwind CDN bootstrap + theme token extension in `src/templates.ts`
- Completed: Tailwind-first conversion of page shell, hero, feed cards, composer, profile panels, demo panels, and admin panel templates
- Completed: Tailwind-first conversion of demo feed cards rendered by `public/app.js`
- Completed: `public/app.css` reduced to compatibility/brand layer (background, brand lockup, state classes, menu open states, form control defaults, HTMX transitions)
- Remaining minor follow-up: visual QA/tweaks across all routes in a running environment

## Current Baseline (from repo inventory)
- `public/app.css`: ~145 unique class selectors
- `src/templates.ts`: ~301 `class="..."` attributes
- Existing layout and interactions are stable and should not change behavior during visual migration

## Migration Strategy
Do this as a phased refactor, route by route, while preserving DOM IDs and JS hooks used by HTMX and `public/app.js`.

### Phase 0: Foundation (done in this repo)
- Add Tailwind CDN + `tailwind.config` block to `src/templates.ts`
- Keep `public/app.css` active as compatibility layer
- Keep app behavior unchanged

### Phase 1: Tokenize and utility aliases
- Define a small design token map in Tailwind config:
  - brand colors (`sixalpha.bg`, `sixalpha.surface`, `sixalpha.accent`, etc.)
  - shadows and glow utilities used across cards/buttons
- Introduce utility bundles as constants in `src/templates.ts` for repeated patterns, for example:
  - panel wrapper
  - primary/secondary/ghost buttons
  - input/textarea/select controls

Deliverable:
- No visual regressions
- fewer repeated long class strings in templates

### Phase 2: Global shell + navigation
Migrate these first because they affect every route:
- `body`, backdrop, shell, topbar, brand lockup
- header actions + avatar frame

Keep in `app.css`:
- complex gradients
- special brand mark styling
- reduced-motion animation overrides

Deliverable:
- home/profile/demo top-level layout uses Tailwind utilities
- `app.css` shrinks for global layout rules

### Phase 3: Shared components
Convert reusable blocks used across many routes:
- `panel`, `stack`, `button`, flash, form controls
- menu/dropdown wrappers
- stat chips and badges

Deliverable:
- `button`, `panel`, `stack` classes removed or reduced to thin helpers
- HTMX loading/disabled states preserved

### Phase 4: Route-specific UI
Migrate in this order:
1. Home feed cards and toolbar (`feedSection`, `postCard`)
2. Composer and edit/delete panels (`composerPanelWithOptions`, memoire forms)
3. Demo route forms and demo feed blocks
4. Profile route sections and access panel
5. Admin/report moderation panel

Deliverable:
- each route fully renders with Tailwind-first classes
- unchanged route behavior and endpoint flow

### Phase 5: CSS cleanup and hardening
- Remove obsolete selectors from `public/app.css` after each phase
- Keep only:
  - branding visuals not worth utility-encoding
  - animation keyframes
  - HTMX transition hooks
- Bump `ASSET_VERSION`
- final pass for responsive checks and accessibility contrast/focus states

## Guardrails
- Do not rename IDs/data attributes consumed by JS (`app.js`) and HTMX targets.
- Preserve route behavior and server HTML contracts.
- Refactor in small commits by component/route to simplify rollback.

## Verification Checklist (per phase)
- `pnpm check`
- Manual flows:
  - guest: `/`, `/demo`, demo add/edit/delete, demo view
  - auth: sign in/up, sign out
  - member: memoire create/edit/delete, comment, reactions
  - profile: required profile completion + edits
  - admin: moderation/report views
- Mobile and desktop spot checks for topbar, feed cards, forms, and menus

## Suggested Execution Sequence
1. Convert shared button + panel primitives first.
2. Convert home feed + composer.
3. Convert demo route.
4. Convert profile/admin.
5. Remove dead CSS and finalize.
