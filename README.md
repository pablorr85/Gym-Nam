# Gym y Ñam

A Store-ready **Expo / React Native + TypeScript** mobile application for fitness, nutrition, bioimpedance body composition, and energy balance analytics. **Google Sheets** serves as the single cloud source of truth (read-only CSV sync with offline caching across `Deporte`, `Comida`, and `Bascula` tabs) — zero backend costs, zero exposed client API keys, and zero intrusive device permissions.

> **Note:** The experimental Gemini Vision bioimpedance screenshot OCR feature is isolated on the [`feat/scale-ai-ocr`](../../tree/feat/scale-ai-ocr) branch so `main` stays clean and Store-compliant without shipping API keys in the client bundle.

---

## Architecture

```text
src/
├── app/                     # Thin Expo Router route files (_layout.tsx + 1-line re-exports)
├── screens/                 # Feature screens co-located with their styles (*.styles.ts)
│   ├── DashboardScreen/     # Energy balance (Day / Week / 30d / Year / All), weight & alcohol
│   ├── GymScreen/           # Daily steps, Gym vs Home frequency, muscle tonnage & Epley 1RM
│   ├── NutritionScreen/     # Calories, 4-4-9 macro % split, training vs rest comparison
│   ├── ScaleScreen/         # Bioimpedance analytics (weight, BMR, % fat, skeletal muscle, visceral, water)
│   └── SettingsScreen/      # Spreadsheet ID, manual sync, fallback BMR & step target
├── components/              # Reusable UI components + *.styles.ts + __tests__/
├── hooks/                   # Shared derived hooks (useAnalyticsData, use-color-scheme)
├── services/                # Pure, framework-agnostic domain logic
│   ├── sheetsService.ts     # 3-tab gviz CSV sync, papaparse parsing, header guards & offline cache
│   ├── energyCalculator.ts  # TDEE estimation engine (BMR + NEAT steps + strength) & net balance
│   └── analyticsService.ts  # Period/day filters, Epley 1RM, muscle tonnage & alcohol streaks
├── store/                   # Zustand store with lightweight persistence & offline cache hydration
├── types/                   # Domain-split TypeScript interfaces (scale, sheets, energy, analytics)
├── theme/                   # Typed ThemeProvider (styled.d.ts), design tokens & primitives
├── config/                  # Centralized, typed environment variable access (env.ts)
└── test-utils/              # Testing helpers (renderWithTheme)
```

### Key Architectural Decisions
- **Store-first security & zero-backend model:** Users own their data in their own Google Sheet (`Deporte`, `Comida`, `Bascula`). Keeping `main` free of client-side AI API keys avoids bundle key extraction and removes unnecessary photo/camera permissions for Google Play and App Store review.
- **Google `gviz` fallback protection:** When a requested tab name (`Bascula`) does not exist in a spreadsheet, Google's `gviz` CSV endpoint silently returns the first sheet instead of a 404. `parseScaleCsv` validates normalized headers to prevent misparsing `Deporte` or `Comida` rows as bioimpedance weigh-ins.
- **Thin Expo Router routes:** `src/app/` only defines navigation structure (`_layout.tsx`, `ThemeProvider`, `ErrorBoundary`) and delegates screen rendering to `src/screens/`.
- **Co-located styling with `styled-components/native`:** Every screen and component separates presentation into `*.styles.ts` files consuming a typed `DefaultTheme` (`src/theme/styled.d.ts`) and using `$`-prefixed transient props so custom props never leak to native host views.
  > *React Native performance note:* React Native does not have a browser DOM or native CSS engine; `styled-components/native` compiles style rules to RN style objects at runtime (`css-to-react-native`). For large virtualized lists (`FlatList`/`FlashList`), `StyleSheet.create` or zero-runtime styling solutions are preferred.
- **Resilient Android `AsyncStorage` persistence:** `gymnam-storage` stays compact (settings only) while bulk CSV rows live in `@gymnam/sheets_cache_v1`, avoiding Android SQLite `CursorWindow` size issues.
- **Pure domain services & React 19 patterns:** Domain services are decoupled from React for fast deterministic testing, and screens avoid synchronous `setState` inside `useEffect` (React 19 Compiler compliant) using derived draft states and `useSyncExternalStore`.

---

## Google Spreadsheet Schema (3 Tabs)

1. **`Deporte`:** `Fecha`, `Semana_ISO`, `Tipo_Sesion` (`Gym` | `Casa` | `Descanso`), `Grupo_Muscular`, `Ejercicio`, `Series`, `Repeticiones`, `Peso_kg`, `Pasos_Diarios`, `Peso_Corporal_kg`, `Notas`
2. **`Comida`:** `Fecha`, `Semana_ISO`, `Momento` (`Desayuno` | `Almuerzo` | `Cena` | `Snack` | `Resumen_Dia`), `Descripcion_Comida`, `Calorias_kcal`, `Proteinas_g`, `Carbohidratos_g`, `Grasas_g`, `Alcohol` (`Sí` | `No`), `Notas`
3. **`Bascula` (optional):** `Fecha`, `Peso_kg`, `BMR_kcal`, `Grasa_pct`, `Musculo_Esqueletico_kg`, `Grasa_Visceral`, `Agua_pct`, `Notas` (optional `Masa_Muscular_kg`)

---

## Energy Expenditure Model (TDEE)

Tunable constants live in [`src/services/energyCalculator.ts`](src/services/energyCalculator.ts):

- **BMR:** Latest reading from the `Bascula` tab, falling back to the configurable Settings BMR (default `1857 kcal`).
- **NEAT (Steps):** `daily_steps * (body_weight_kg * 0.00057)` (~48 kcal per 1,000 steps at 84 kg).
- **Strength Training (`Gym` / `Casa`, ignoring `Descanso`):** Session base (`180 kcal` Gym / `110 kcal` Home) + `min(tonnage_kg * 0.015, 250)`.
- **Net Caloric Balance:** `calories_ingested - (BMR + step_kcal + workout_kcal)` (negative = deficit, positive = surplus).

---

## Local Setup & Quality Gate

```bash
npm install
cp .env.example .env   # optional default Spreadsheet ID (.env is gitignored)
npx expo start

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
