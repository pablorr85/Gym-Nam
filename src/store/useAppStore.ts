import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { FoodRow, ScaleLog, SportRow, WeightTrend } from '@/types';
import {
  clearCachedSheets,
  extractSpreadsheetId,
  fetchAndSyncSheets,
  loadCachedSheets,
  loadSpreadsheetId,
  normalizeDateString,
  saveSpreadsheetId,
} from '@/services/sheetsService';
import { ENERGY_CONFIG } from '@/services/energyCalculator';
import { getTodayDateString } from '@/services/analyticsService';
import { env } from '@/config/env';

export { getTodayDateString };

const SCALE_LOGS_BACKUP_KEY = '@gymnam/scale_logs_v1';

const sanitizeOptionalPositive = (value: unknown): number | undefined => {
  if (typeof value !== 'number') return undefined;
  return Number.isFinite(value) && value > 0 ? value : undefined;
};

export const normalizeAndSortScaleLogs = (logs: ScaleLog[]): ScaleLog[] => {
  const byId = new Map<string, ScaleLog>();

  for (const log of logs) {
    if (!log || !log.id) continue;
    const normalizedDate = normalizeDateString(log.date) || String(log.date || '').trim();
    if (!normalizedDate) continue;

    byId.set(log.id, {
      ...log,
      date: normalizedDate,
      weight: Number.isFinite(log.weight) ? log.weight : 0,
      bmr: Number.isFinite(log.bmr) ? Math.round(log.bmr) : 0,
      bodyFat: sanitizeOptionalPositive(log.bodyFat),
      muscleMass: sanitizeOptionalPositive(log.muscleMass),
      createdAt: Number.isFinite(log.createdAt) ? log.createdAt : Date.now(),
    });
  }

  return Array.from(byId.values()).sort((a, b) => {
    const dateCmp = b.date.localeCompare(a.date);
    if (dateCmp !== 0) return dateCmp;
    return (b.createdAt || 0) - (a.createdAt || 0);
  });
};

const deriveLatestBmr = (sortedLogs: ScaleLog[], fallbackBmr: number): number => {
  const newestWithBmr = sortedLogs.find((l) => Number.isFinite(l.bmr) && l.bmr > 0);
  if (newestWithBmr) return Math.round(newestWithBmr.bmr);
  return fallbackBmr > 0 ? Math.round(fallbackBmr) : ENERGY_CONFIG.DEFAULT_BMR_KCAL;
};

const persistScaleLogsBackup = (logs: ScaleLog[]): void => {
  void AsyncStorage.setItem(SCALE_LOGS_BACKUP_KEY, JSON.stringify(logs)).catch((err) => {
    console.warn('Error guardando respaldo de scaleLogs:', err);
  });
};

const loadScaleLogsBackup = async (): Promise<ScaleLog[]> => {
  try {
    const raw = await AsyncStorage.getItem(SCALE_LOGS_BACKUP_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ScaleLog[]) : [];
  } catch {
    return [];
  }
};

interface AppState {
  // === Bioimpedance Scale State (INTACT) ===
  scaleLogs: ScaleLog[];
  currentBMR: number;

  // === Settings & Google Sheets Sync State ===
  spreadsheetId: string;
  settingsBMR: number; // Configurable fallback BMR (default 1857 kcal)
  targetSteps: number;
  sportRows: SportRow[];
  foodRows: FoodRow[];
  lastSyncedAt: string | null;

  // === Transient Sync UI State (not persisted) ===
  isSyncing: boolean;
  syncError: string | null;
  hasHydrated: boolean;

  // === Bioimpedance Scale Actions (INTACT) ===
  addScaleLog: (scaleLog: Omit<ScaleLog, 'id' | 'createdAt'>) => void;
  deleteScaleLog: (id: string) => void;
  setCurrentBMR: (bmr: number) => void;
  getWeightTrend: () => WeightTrend;

  // === Settings & Sync Actions ===
  setSpreadsheetId: (rawInput: string) => Promise<string>;
  setSettingsBMR: (bmr: number) => void;
  setTargetSteps: (steps: number) => void;
  syncFromSheets: (overrideSheetId?: string) => Promise<{ ok: boolean; error?: string }>;
  hydrateExternalStorage: () => Promise<void>;
  clearSheetCache: () => Promise<void>;
  setHasHydrated: (hydrated: boolean) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Bioimpedance Scale defaults (preserve existing AsyncStorage data)
      scaleLogs: [],
      currentBMR: ENERGY_CONFIG.DEFAULT_BMR_KCAL,

      // Sheets & Settings defaults
      spreadsheetId: extractSpreadsheetId(env.defaultSpreadsheetId),
      settingsBMR: ENERGY_CONFIG.DEFAULT_BMR_KCAL,
      targetSteps: 10000,
      sportRows: [],
      foodRows: [],
      lastSyncedAt: null,

      // Transient flags
      isSyncing: false,
      syncError: null,
      hasHydrated: false,

      // === Bioimpedance Scale Actions ===
      addScaleLog: (scaleLogData) => {
        const normalizedDate =
          normalizeDateString(scaleLogData.date) || getTodayDateString();

        const newScaleLog: ScaleLog = {
          ...scaleLogData,
          date: normalizedDate,
          weight: Number(scaleLogData.weight),
          bmr: Math.round(scaleLogData.bmr),
          bodyFat: sanitizeOptionalPositive(scaleLogData.bodyFat),
          muscleMass: sanitizeOptionalPositive(scaleLogData.muscleMass),
          id: `s_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
          createdAt: Date.now(),
        };

        set((state) => {
          const sorted = normalizeAndSortScaleLogs([newScaleLog, ...state.scaleLogs]);
          persistScaleLogsBackup(sorted);
          return {
            scaleLogs: sorted,
            currentBMR: deriveLatestBmr(sorted, state.settingsBMR),
          };
        });
      },

      deleteScaleLog: (id) => {
        set((state) => {
          const remaining = normalizeAndSortScaleLogs(
            state.scaleLogs.filter((s) => s.id !== id)
          );
          persistScaleLogsBackup(remaining);
          return {
            scaleLogs: remaining,
            currentBMR: deriveLatestBmr(remaining, state.settingsBMR),
          };
        });
      },

      setCurrentBMR: (bmr) => {
        const safeBmr = Math.max(500, Math.round(bmr));
        set({ currentBMR: safeBmr });
      },

      getWeightTrend: () => {
        const state = get();
        if (state.scaleLogs.length === 0) {
          return {
            currentWeight: null,
            previousWeight: null,
            difference: null,
            latestDate: null,
          };
        }

        const sorted = normalizeAndSortScaleLogs(state.scaleLogs);

        const latest = sorted[0];
        const previous = sorted.length > 1 ? sorted[1] : null;

        const currentWeight = Number(latest.weight.toFixed(1));
        const previousWeight = previous ? Number(previous.weight.toFixed(1)) : null;
        const difference =
          previousWeight !== null
            ? Number((currentWeight - previousWeight).toFixed(1))
            : null;

        return {
          currentWeight,
          previousWeight,
          difference,
          latestDate: latest.date,
        };
      },

      // === Settings & Sync Actions ===
      setSpreadsheetId: async (rawInput) => {
        const cleanId = await saveSpreadsheetId(rawInput);
        set({ spreadsheetId: cleanId, syncError: null });
        return cleanId;
      },

      setSettingsBMR: (bmr) => {
        const safeBmr = Math.max(800, Math.min(5000, Math.round(bmr)));
        set((state) => ({
          settingsBMR: safeBmr,
          currentBMR: state.scaleLogs.length === 0 ? safeBmr : state.currentBMR,
        }));
      },

      setTargetSteps: (steps) => {
        const safeSteps = Math.max(1000, Math.min(50000, Math.round(steps)));
        set({ targetSteps: safeSteps });
      },

      syncFromSheets: async (overrideSheetId) => {
        const state = get();
        const targetId = extractSpreadsheetId(overrideSheetId ?? state.spreadsheetId);

        if (!targetId) {
          const error = 'Configura tu SPREADSHEET_ID en Ajustes para sincronizar.';
          set({ syncError: error, isSyncing: false });
          return { ok: false, error };
        }

        if (state.isSyncing) {
          return { ok: false, error: 'Sincronización en curso...' };
        }

        set({ isSyncing: true, syncError: null });

        try {
          const payload = await fetchAndSyncSheets(targetId);
          set({
            spreadsheetId: payload.spreadsheetId,
            sportRows: payload.sportRows,
            foodRows: payload.foodRows,
            lastSyncedAt: payload.lastSyncedAt,
            isSyncing: false,
            syncError: null,
          });
          return { ok: true };
        } catch (err) {
          const message =
            err instanceof Error
              ? err.message
              : 'Error desconocido al sincronizar con Google Sheets.';
          // Keep existing cached sportRows/foodRows intact for offline viewing
          set({ isSyncing: false, syncError: message });
          return { ok: false, error: message };
        }
      },

      hydrateExternalStorage: async () => {
        const [storedId, cached, backupScaleLogs] = await Promise.all([
          loadSpreadsheetId(),
          loadCachedSheets(),
          loadScaleLogsBackup(),
        ]);

        const state = get();
        const updates: Partial<AppState> = {};

        // Merge & normalize scaleLogs from Zustand + dedicated backup key
        const mergedScaleLogs = normalizeAndSortScaleLogs([
          ...backupScaleLogs,
          ...state.scaleLogs,
        ]);

        if (mergedScaleLogs.length > 0) {
          updates.scaleLogs = mergedScaleLogs;
          updates.currentBMR = deriveLatestBmr(mergedScaleLogs, state.settingsBMR);
          persistScaleLogsBackup(mergedScaleLogs);
        }

        if (!state.spreadsheetId && storedId) {
          updates.spreadsheetId = storedId;
        }
        if (state.sportRows.length === 0 && state.foodRows.length === 0 && cached) {
          updates.sportRows = cached.sportRows;
          updates.foodRows = cached.foodRows;
          updates.lastSyncedAt = cached.lastSyncedAt;
          if (!updates.spreadsheetId && !state.spreadsheetId && cached.spreadsheetId) {
            updates.spreadsheetId = cached.spreadsheetId;
          }
        }

        if (Object.keys(updates).length > 0) {
          set(updates);
        }
      },

      clearSheetCache: async () => {
        await clearCachedSheets();
        set({
          sportRows: [],
          foodRows: [],
          lastSyncedAt: null,
          syncError: null,
        });
      },

      setHasHydrated: (hydrated) => set({ hasHydrated: hydrated }),
    }),
    {
      name: 'gymnam-storage',
      storage: createJSONStorage(() => AsyncStorage),
      // Keep gymnam-storage lightweight (never duplicate large Sheets CSV caches here;
      // Sheets data lives in @gymnam/sheets_cache_v1 so scaleLogs is never at risk of
      // hitting Android AsyncStorage CursorWindow limits).
      partialize: (state) => ({
        scaleLogs: state.scaleLogs,
        currentBMR: state.currentBMR,
        spreadsheetId: state.spreadsheetId,
        settingsBMR: state.settingsBMR,
        targetSteps: state.targetSteps,
        lastSyncedAt: state.lastSyncedAt,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);
