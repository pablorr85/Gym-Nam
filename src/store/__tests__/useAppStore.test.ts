import { normalizeAndSortScaleLogs, useAppStore } from '@/store/useAppStore';
import { saveCachedSheets } from '@/services/sheetsService';

describe('useAppStore', () => {
  beforeEach(() => {
    useAppStore.setState({
      scaleLogs: [],
      currentBMR: 1857,
      settingsBMR: 1857,
      targetSteps: 10000,
      spreadsheetId: '',
      sportRows: [],
      foodRows: [],
      lastSyncedAt: null,
      isSyncing: false,
      syncError: null,
    });
  });

  it('normalizes dates, deduplicates by date, and sorts scale logs newest-first', () => {
    const normalized = normalizeAndSortScaleLogs([
      {
        id: 'a',
        date: '02/09/2026',
        weight: 87,
        bmr: 1920,
        bodyFat: Number.NaN,
        createdAt: 1,
      },
      {
        id: 'b',
        date: '2026-12-01',
        weight: 84,
        bmr: 1870,
        skeletalMuscleMass: 44.25,
        visceralFat: 7,
        bodyWaterPct: 58.6,
        createdAt: 2,
      },
      {
        id: 'c',
        date: '02/09/2026',
        weight: 86.8,
        bmr: 1915,
        createdAt: 3,
      },
    ]);

    expect(normalized).toHaveLength(2);
    expect(normalized.map((l) => l.date)).toEqual(['2026-12-01', '2026-09-02']);
    expect(normalized[0].skeletalMuscleMass).toBe(44.25);
    expect(normalized[1].weight).toBe(86.8);
    expect(normalized[1].bodyFat).toBeUndefined();
  });

  it('hydrates Deporte, Comida, and Bascula offline cache and derives latest currentBMR', async () => {
    await saveCachedSheets({
      spreadsheetId: 'SHEET_TEST_1',
      sportRows: [],
      foodRows: [],
      scaleLogs: [
        {
          id: 'sheet_scale_2026-11-15',
          date: '15/11/2026',
          weight: 84.4,
          bmr: 1885,
          bodyFat: 18.9,
          visceralFat: 7,
          createdAt: 1,
        },
        {
          id: 'sheet_scale_2026-12-10',
          date: '2026-12-10',
          weight: 84.1,
          bmr: 1849,
          bodyFat: 18.8,
          skeletalMuscleMass: 44.25,
          visceralFat: 7,
          bodyWaterPct: 58.6,
          createdAt: 2,
        },
      ],
      lastSyncedAt: '2026-12-10T10:00:00.000Z',
    });

    await useAppStore.getState().hydrateExternalStorage();

    const state = useAppStore.getState();
    expect(state.spreadsheetId).toBe('SHEET_TEST_1');
    expect(state.scaleLogs).toHaveLength(2);
    expect(state.scaleLogs[0].date).toBe('2026-12-10');
    expect(state.currentBMR).toBe(1849);
  });

  it('falls back to settingsBMR when scaleLogs is empty or cache is cleared', async () => {
    useAppStore.getState().setSettingsBMR(1900);
    expect(useAppStore.getState().currentBMR).toBe(1900);

    useAppStore.setState({
      scaleLogs: [
        { id: 's1', date: '2026-12-10', weight: 84, bmr: 1849, createdAt: 1 },
      ],
      currentBMR: 1849,
    });

    await useAppStore.getState().clearSheetCache();
    expect(useAppStore.getState().scaleLogs).toHaveLength(0);
    expect(useAppStore.getState().currentBMR).toBe(1900);
  });

  it('computes weight trend from latest two bioimpedance scale entries', () => {
    useAppStore.setState({
      scaleLogs: [
        { id: 's1', date: '2026-12-10', weight: 84.2, bmr: 1849, createdAt: 2 },
        { id: 's2', date: '2026-12-03', weight: 85.0, bmr: 1860, createdAt: 1 },
      ],
    });

    expect(useAppStore.getState().getWeightTrend()).toEqual({
      currentWeight: 84.2,
      previousWeight: 85.0,
      difference: -0.8,
      latestDate: '2026-12-10',
    });
  });
});
