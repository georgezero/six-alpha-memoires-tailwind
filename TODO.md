# Memoires TODO

## Completed Recently

- [x] Optional memoire title in non-demo and demo UI
- [x] DB migration for `memory_posts.title` (`0002_memoire_title.sql`)
- [x] Multi-emoji reactions in non-demo and demo
- [x] Canonical open routes (`/memoires/view/:id`, `/demo/view/:id`)
- [x] Demo seed expansion + local title backfill migration
- [x] Feed window tag + load-more behavior for demo/non-demo

## High Priority

- [ ] Live hero stats updates
  - [ ] Phase 1: HTMX out-of-band updates after local actions
  - [ ] Phase 2: SSE/WebSocket for multi-user real-time updates

- [ ] Search by keyword
  - [ ] UI search input on `/memoires`
  - [ ] Search body + title (and tags once persisted in DB)
  - [ ] Paginated server query API
  - [ ] Optional indexing optimization (trigram/full-text)

## Medium Priority

- [ ] API ingestion pipeline for memoires
  - [ ] Idempotent upsert by `(source, external_id)`
  - [ ] Authenticated import endpoint
  - [ ] `dry_run` mode for validation
  - [ ] Import logs/errors and retry visibility

- [ ] Persist memoire tags in non-demo mode
  - [ ] Add DB column/table for tags
  - [ ] Save tags from existing form fields
  - [ ] Render/search/filter tags from DB data

- [ ] Convert feed pagination to server-backed pagination
  - [ ] Keep current UX but load additional pages from server
  - [ ] Align stats/count behavior with paged datasets

## Cleanup / Polish

- [ ] Remove demo title-migration helper after enough rollout time
- [ ] Add basic automated test coverage for add/edit/delete/comment/reaction routes
- [ ] Document deployment and rollback runbook (including Cloudflare tunnel notes)
