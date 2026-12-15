/**
 * Centralized, typed access to public Expo environment variables.
 * Never read `process.env` directly across services or UI components.
 *
 * Configure real values in `.env` (gitignored) based on `.env.example`.
 */
export interface AppEnv {
  readonly geminiApiKey: string;
  readonly openAiApiKey: string;
  readonly defaultSpreadsheetId: string;
}

export const env: AppEnv = {
  geminiApiKey: (process.env.EXPO_PUBLIC_GEMINI_API_KEY ?? '').trim(),
  openAiApiKey: (process.env.EXPO_PUBLIC_OPENAI_API_KEY ?? '').trim(),
  defaultSpreadsheetId: (process.env.EXPO_PUBLIC_DEFAULT_SPREADSHEET_ID ?? '').trim(),
};
