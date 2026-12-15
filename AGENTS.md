This is an Expo/React Native mobile application. Prioritize mobile-first patterns, performance, and cross-platform compatibility.

## Expo has changed — do not trust your training data

Expo ships breaking changes every SDK release. APIs you remember are likely renamed, moved, or removed. Before writing any code that touches an Expo, EAS, or React Native API:

1. Read the major version of the `expo` package in `package.json`.
2. Fetch the matching versioned docs: `https://docs.expo.dev/versions/v<major>.0.0/`
3. For anything else, fetch https://docs.expo.dev/llms.txt — an index of all Expo docs with corrections to common LLM misconceptions. Follow its links to the specific page you need; never answer from memory.

## Commands

Use `bunx` instead of `npx` if the project uses bun (`bun.lock` present).

```bash
npx expo install <package>  # ALWAYS use instead of npm/yarn/pnpm/bun add — resolves SDK-compatible versions
npx expo start              # start the dev server
npm run lint                # eslint (eslint-config-expo)
npm run typecheck           # tsc --noEmit
npm test                    # jest-expo + @testing-library/react-native
npm run check               # full quality gate (typecheck + lint + test)
npx expo-doctor             # diagnose dependency and config issues
npx expo install --fix      # fix incompatible package versions
```

Run `npm run check` (`typecheck`, `lint`, and `test`) before declaring any task done.

## Navigation & Routing

- Use **Expo Router** for all navigation. Routes live in `src/app/` — keep route files thin (1-line re-exports from `src/screens/`), while `_layout.tsx` defines navigators, `ThemeProvider`, and `ErrorBoundary`.
- Keep all non-route code (screens, components, styles, hooks, services, tests) outside `src/app/`.
- Import `Link`, `router`, and `useLocalSearchParams` from `expo-router`.
- Docs: https://docs.expo.dev/router/introduction.md

## Project Architecture & Conventions

- **Styling:** Co-locate styles in `*.styles.ts` files using `styled-components/native` with the typed theme (`src/theme/theme.ts` + `src/theme/styled.d.ts`). Always prefix custom style props with `$` (transient props) so they never leak to native views.
- **Types:** Keep domain types split under `src/types/*.types.ts` and re-exported through `src/types/index.ts`.
- **Environment variables:** Read public env vars exclusively through `src/config/env.ts` (`EXPO_PUBLIC_*`). Never commit `.env` — only update `.env.example`.
- **Domain logic & State:** Keep pure calculations in `src/services/` and shared derived selectors in `src/hooks/`. Keep Zustand's `gymnam-storage` lightweight (store bulk Google Sheets CSV caches in `@gymnam/sheets_cache_v1` across the `Deporte`, `Comida`, and `Bascula` tabs; keep `main` free of client-side AI API keys — experimental OCR lives on `feat/scale-ai-ocr`).
- **Testing:** Add unit tests under `__tests__/` for domain services/store and RNTL component tests wrapped with `renderWithTheme` (`src/test-utils/renderWithTheme.tsx`).
- **Git:** Follow Conventional Commits (`feat`, `fix`, `refactor`, `test`, `chore`, `docs`).

## Building with EAS

Use EAS to build, sign, and submit the app in the cloud (`eas build`, `eas submit`) and to ship over-the-air updates (`eas update`) — no local Xcode or Android Studio required. Run EAS CLI as `bunx eas-cli <command>` in Bun projects, or `npx eas-cli@latest <command>` otherwise; substitute that for bare `eas` in docs examples.
Docs: https://docs.expo.dev/eas/index.md

## Rules

- If `ios/` and `android/` directories do not exist, they are generated (Continuous Native Generation). Never create or edit them by hand — configure native behavior in `app.json` and config plugins.
- Expo Go only includes its bundled native modules. After adding a library with native code, the app needs a development build: `npx expo run:ios|android` locally, or `eas build --profile development`.
- Prefer recommended Expo modules over third-party libraries, and check your available skills before adding dependencies. Docs: https://docs.expo.dev/versions/latest/index.md
