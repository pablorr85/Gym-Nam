---
name: expo-testing
description: Testing conventions for Gym y Ñam using jest-expo and @testing-library/react-native (RNTL). Covers pure domain tests, Zustand/AsyncStorage integration tests, and themed UI component tests.
---

# Gym y Ñam — Testing Skill

Use this skill whenever adding or updating tests in this repository.

## 1. Test Pyramid
1. **Domain Unit Tests (`src/services/__tests__/*.test.ts`):** Test CSV parsing, localized numbers, date normalization, TDEE energy formulas, 1RM (Epley), and period aggregations without React overhead.
2. **Store Integration Tests (`src/store/__tests__/*.test.ts`):** Test Zustand actions, historical sorting, BMR derivation, and `AsyncStorage` backup recovery using the in-memory mock configured in `jest.setup.ts`.
3. **Component Tests (`src/components/<Name>/__tests__/*.test.tsx`):** Render components with `renderWithTheme` from `@/test-utils/renderWithTheme`, query by accessible text or `testID`, and simulate interactions with `fireEvent`.

## 2. Deterministic Rules
- Never make real network requests in unit tests.
- Pass an explicit `referenceDate` to date-sensitive analytics functions when testing week/month/year boundaries.
- Reset Zustand state inside `beforeEach` so tests are completely order-independent.

## 3. Quality Gate
Run the full gate before committing:
```bash
npm run check
```
