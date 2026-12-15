/**
 * Centralized, typed access to public Expo environment variables.
 * Never read `process.env` directly across services or UI components.
 *
 * Configure local values in `.env` (gitignored) based on `.env.example`.
 */
export interface AppEnv {
  readonly defaultSpreadsheetId: string;
}

export const env: AppEnv = {
  defaultSpreadsheetId: (process.env.EXPO_PUBLIC_DEFAULT_SPREADSHEET_ID ?? '').trim(),
};
