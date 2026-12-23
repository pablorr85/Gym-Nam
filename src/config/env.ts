/**
 * Centralized, typed access to public Expo environment variables.
 * Never read `process.env` directly across services or UI components.
 *
 * Configure local values in `.env` (gitignored) based on `.env.example`.
 */
const DEFAULT_TEMPLATE_SPREADSHEET_ID = '1406XV_xHHLr0CdXSeA5CbCTjhW5w58NEsMhHF-TG7B8';

const resolvedTemplateId =
  (process.env.EXPO_PUBLIC_TEMPLATE_SPREADSHEET_ID ?? '').trim() ||
  DEFAULT_TEMPLATE_SPREADSHEET_ID;

export interface AppEnv {
  readonly defaultSpreadsheetId: string;
  readonly templateSpreadsheetId: string;
  readonly templateSpreadsheetUrl: string;
}

export const env: AppEnv = {
  defaultSpreadsheetId: (process.env.EXPO_PUBLIC_DEFAULT_SPREADSHEET_ID ?? '').trim(),
  templateSpreadsheetId: resolvedTemplateId,
  templateSpreadsheetUrl: `https://docs.google.com/spreadsheets/d/${encodeURIComponent(
    resolvedTemplateId
  )}/copy`,
};
