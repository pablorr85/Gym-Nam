# Gym y Ñam

A mobile **Expo / React Native + TypeScript** application for tracking body composition (bioimpedance smart scale screenshots with AI OCR) alongside read-only training, daily steps, nutrition, and energy balance analytics synced from **Google Sheets (CSV)** with offline caching.

---

## Architecture

```text
src/
├── app/                     # Thin Expo Router route files (_layout.tsx + 1-line re-exports)
├── screens/                 # Feature screens co-located with their styles (*.styles.ts)
│   ├── DashboardScreen/
│   ├── GymScreen/
│   ├── NutritionScreen/
│   ├── ScaleScreen/
│   └── SettingsScreen/
├── components/              # Reusable UI components + *.styles.ts + __tests__/
├── hooks/                   # Shared derived hooks (useAnalyticsData, use-color-scheme)
├── services/                # Pure, framework-agnostic domain logic
│   ├── sheetsService.ts     # Google Sheets gviz CSV sync, papaparse parsing & offline cache
│   ├── energyCalculator.ts  # TDEE estimation engine (BMR + NEAT steps + strength) & net balance
│   ├── analyticsService.ts  # Period/day filters, Epley 1RM, muscle tonnage & alcohol streaks
│   └── aiService.ts         # Bioimpedance screenshot OCR via Gemini Vision (with demo fallback)
├── store/                   # Zustand store with lightweight persistence & scale backup key
├── types/                   # Domain-split TypeScript interfaces (scale, sheets, energy, analytics)
├── theme/                   # Typed ThemeProvider (styled.d.ts), design tokens & primitives
├── config/                  # Centralized, typed environment variable access (env.ts)
└── test-utils/              # Testing helpers (renderWithTheme)
```

### Key Architectural Decisions
- **Thin Expo Router routes:** `src/app/` only defines navigation structure (`_layout.tsx`, `ThemeProvider`, `ErrorBoundary`) and delegates screen rendering to `src/screens/`. This keeps non-route files (styles, hooks, tests) outside Expo Router's file-based routing tree.
- **Co-located styling with `styled-components/native`:** Every screen and component separates presentation into `*.styles.ts` files consuming a typed `DefaultTheme` (`src/theme/styled.d.ts`) and using `$`-prefixed transient props so style props never leak to native host views.
  > *React Native performance note:* React Native does not have a browser DOM or native CSS engine; `styled-components/native` converts style rules to RN style objects at runtime (`css-to-react-native`). For very large virtualized lists (`FlatList`/`FlashList`), `StyleSheet.create` or zero-runtime styling solutions are preferred to avoid per-item runtime overhead.
- **Resilient Android `AsyncStorage` persistence:** `scaleLogs` (bioimpedance history) is persisted in a lightweight `gymnam-storage` payload **without** duplicating large Google Sheets CSV caches (stored separately in `@gymnam/sheets_cache_v1`), and mirrored to a dedicated backup key (`@gymnam/scale_logs_v1`) to protect user data against Android SQLite `CursorWindow` size limits.
- **Pure domain services & React 19 patterns:** Business logic (`sheetsService`, `energyCalculator`, `analyticsService`) is decoupled from React components for fast, deterministic unit tests. Screens avoid synchronous `setState` calls inside `useEffect` (React 19 Compiler compliant) via derived nullable draft states and `useSyncExternalStore`.

---

## Energy Expenditure Model (TDEE)

Tunable constants live in [`src/services/energyCalculator.ts`](src/services/energyCalculator.ts):

- **BMR:** Most recent bioimpedance scale reading, falling back to the configurable Settings BMR (default `1857 kcal`).
- **NEAT (Steps):** `daily_steps * (body_weight_kg * 0.00057)` (~48 kcal per 1,000 steps at 84 kg).
- **Strength Training (`Gym` / `Casa`, ignoring `Descanso`):** Session base (`180 kcal` Gym / `110 kcal` Home) + `min(tonnage_kg * 0.015, 250)`.
- **Net Caloric Balance:** `calories_ingested - (BMR + step_kcal + workout_kcal)` (negative = deficit, positive = surplus).

---

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create your local `.env` file from the template (`.env` is gitignored):
   ```bash
   cp .env.example .env
   ```
3. Start the Expo dev server:
   ```bash
   npx expo start
   ```

---

## Quality Gate & Testing Scripts

```bash
npm run typecheck      # Strict TypeScript check (tsc --noEmit)
npm run lint           # ESLint with eslint-config-expo
npm test               # Unit, store & component tests (jest-expo + RNTL)
npm run test:coverage  # Jest coverage report
npm run check          # Full quality gate: typecheck + lint + test
```

---

## Android APK Build (EAS)

```bash
npx eas-cli@latest login
npx eas-cli@latest build --platform android --profile preview
```
