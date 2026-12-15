---
name: react-native-architecture
description: Project architectural standards for Gym y Ñam — Expo Router thin routes, co-located styled-components/native files, domain-split TypeScript types, typed env access, and resilient AsyncStorage persistence on Android.
---

# Gym y Ñam — React Native Architecture Skill

Use this skill whenever adding a new screen, component, domain service, or state slice.

## 1. Thin Routes in `src/app/`
- Every screen implementation lives in `src/screens/<ScreenName>/` with:
  - `<ScreenName>.tsx`
  - `<ScreenName>.styles.ts`
- `src/app/<route>.tsx` should only re-export the screen (`export { FooScreen as default } from '@/screens/FooScreen/FooScreen';`).

## 2. Co-located Styling (`styled-components/native`)
- Put all styled views/texts in `<Name>.styles.ts` next to `<Name>.tsx`.
- Read palette and tokens via `({ theme }) => theme.colors.*` (typed via `src/theme/styled.d.ts`).
- Always use transient props (`$active`, `$color`, `$bg`, `$widthPct`) for dynamic styles so props do not leak to React Native host components.
- Reuse shared layout primitives from `src/theme/primitives.ts` (`ScreenScroll`, `Card`, `CardHeader`, `StatsRow`, `ProgressTrack`, `ProgressFill`).
- Performance note: for large virtualized lists (`FlatList` / `FlashList` with 100+ rows), prefer `StyleSheet.create` to avoid runtime style compilation overhead per recycled item.

## 3. Domain Types & Environment Config
- Group TypeScript interfaces by bounded context under `src/types/<domain>.types.ts` and export them from `src/types/index.ts`.
- Read all `EXPO_PUBLIC_*` variables from `src/config/env.ts`; never scatter `process.env` reads across screens or services.

## 4. Android AsyncStorage Safety & 3-Tab Sheets Model
- Keep `gymnam-storage` (Zustand persist) compact (settings only) so it never risks hitting Android SQLite `CursorWindow` limits.
- Store bulk Google Sheets CSV caches (`Deporte`, `Comida`, `Bascula`) in `@gymnam/sheets_cache_v1` and validate `Bascula` headers against Google `gviz` silent first-sheet fallback.
- Never ship paid AI API keys in `main` client bundles (experimental AI OCR lives on `feat/scale-ai-ocr`).
