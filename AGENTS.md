# AGENTS.md — Gourmet Map

Always read SPEC.md before starting any task.

## Stack
- Expo + React Native + TypeScript
- Supabase (Postgres, RLS, Edge Functions)
- TanStack Query for all data fetching and mutations
- Zod for all validation (forms, API responses, extraction results)
- openai npm package pointed at Moonshot CN region (NOT api.openai.com)

## LLM / Extraction Rules
- All LLM calls must go through `src/lib/moonshot.ts` only.
- Use the `openai` npm package with:
    baseURL: https://api.moonshot.cn/v1
    apiKey: process.env.MOONSHOT_API_KEY
    model: kimi-k2.5
- Never call api.openai.com or api.moonshot.ai — CN region only.
- All extraction calls must go through the adapter interface at `src/extraction/adapter.ts`.
- Never call the Moonshot client directly from a screen, component, or Edge Function —
  always go through the adapter factory at `src/extraction/index.ts`.
- Use tool_calling (function calling) for structured extraction output — never parse raw text.
- If tool_call response is missing or fails Zod parse, return confidence_score: 0 and status: failed.
- Use EXPO_PUBLIC_USE_MOCK_EXTRACTOR=true to activate mock adapter in dev/test.

## Database Rules
- Every table must have Row-Level Security (RLS) enabled.
- Users can only read/write their own rows in: profiles, conversions, source_posts.
- place_mentions and rankings are readable by all authenticated users.
- Admin-only operations require profiles.role = 'admin' check in RLS policy.
- All schema changes must produce a new migration file in supabase/migrations/.
- Never write raw SQL from the frontend or from React Native screens.
- All DB access goes through repository functions in src/lib/repository/.

## Code Rules
- All screens go in src/app/ (Expo Router file-based routing).
- All shared UI goes in src/components/.
- All TanStack Query hooks go in src/hooks/.
- Keep components under 150 lines — split if larger.
- No hardcoded strings for places, cuisines, or countries — use constants or DB lookup.
- Never commit secrets or API keys — use environment variables only.
- .env.example must stay up to date with every new env var added.

## Before Marking Any Task Complete
Run these in order and confirm all pass:
1. tsc --noEmit
2. jest --passWithNoTests
3. eslint . --fix (fix, don't just report)
Confirm no console errors when screens render in Expo Go.

## Ask Before Doing
Ask the user before:
- Changing the DB schema (adding/removing columns or tables)
- Adding new npm packages
- Changing the conversion status lifecycle
- Changing RLS policies

## Never Do
- Call api.openai.com
- Call api.moonshot.ai (use .cn only)
- Call LLM outside the adapter interface
- Write SQL directly from a screen or component
- Skip RLS on any table
- Hardcode API keys or Supabase credentials
- Count unconfirmed conversions in rankings

## Approval Policy
- Writes inside the project root: allowed without approval
- New files outside src/, supabase/, or root config files: ask first
- Deleting files: always ask first

## Seed Data
Provide seed data for local development:
- 3 mock users with different default_country values (CN, US, JP)
- 5 mock conversions (mix of confirmed, needs_review, rejected)
- 2 mock weekly ranking entries
- Mock extractor fixtures keyed by URL pattern in src/extraction/mock-adapter.ts