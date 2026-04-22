# SPEC.md — Gourmet Map

## Goal
Build a production-ready mobile MVP called "Gourmet Map". Users share Instagram Reel/post 
URLs into the app. The app extracts F&B recommendation data (restaurant, bar, café), lets 
the user review and confirm the extraction, saves it to their personal collection, and 
contributes confirmed entries to public weekly rankings of places and creators.

## Stack
- Mobile: Expo + React Native + TypeScript
- Backend/Auth/DB: Supabase (Postgres, RLS, Edge Functions)
- Data fetching: TanStack Query
- Validation: Zod
- Extraction: adapter interface (mock extractor initially; swap-in real provider later)

## Commands
- Start app: `npx expo start`
- Run tests: `jest --passWithNoTests`
- Type check: `tsc --noEmit`
- DB migrations: `supabase db push`
- Lint: `eslint . --fix`

## Project Structure
src/
  app/           → Expo Router screens
  components/    → shared UI
  hooks/         → TanStack Query hooks
  lib/           → supabase client, zod schemas, utils
  extraction/    → adapter interface + mock + real providers
  workers/       → background/queue logic
supabase/
  migrations/    → SQL files
  functions/     → Edge Functions
AGENTS.md
SPEC.md

## Boundaries
✅ Always: run `tsc --noEmit` and `jest` before finishing a task; use RLS on all tables;
           use the extraction adapter interface (never call provider directly from screen)
⚠️ Ask first: schema changes, adding npm packages, changing status lifecycle
🚫 Never: commit secrets/API keys; skip RLS; write direct SQL from frontend;
          bypass the extraction adapter pattern

## Data Model
Tables: profiles, source_posts, creators, places, conversions,
        place_mentions, weekly_place_rankings, weekly_creator_rankings, countries, cities

Conversion status lifecycle: pending → processing → needs_review → confirmed | rejected | failed

## Ranking Rule
Only confirmed conversions count toward rankings. Rankings group by country + ISO week.

## Done When
Each phase is complete when: all TypeScript compiles clean, jest passes, 
screens render without console errors, and the acceptance criteria listed 
in each phase prompt are verifiable.