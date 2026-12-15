import AsyncStorage from '@react-native-async-storage/async-storage';
import { normalizeAndSortScaleLogs, useAppStore } from '@/store/useAppStore';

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

  it('normalizes historical dates, sorts newest-first, and preserves latest currentBMR', () => {
    useAppStore.getState().addScaleLog({
      date: '2026-12-11',
      weight: 83.2,
      bmr: 1860,
      bodyFat: 16.1,
    });

    // Adding an older historical entry in Spanish format must NOT overwrite currentBMR
    useAppStore.getState().addScaleLog({
      date: '05/10/2026',
      weight: 86.5,
      bmr: 1910,
      bodyFat: Number.NaN,
    });

    const { scaleLogs, currentBMR } = useAppStore.getState();
    expect(scaleLogs).toHaveLength(2);
    expect(scaleLogs.map((l) => l.date)).toEqual(['2026-12-11', '2026-10-05']);
    expect(currentBMR).toBe(1860);
    expect(scaleLogs[1].bodyFat).toBeUndefined();
  });

  it('recovers scaleLogs from dedicated AsyncStorage backup during hydrateExternalStorage', async () => {
    useAppStore.getState().addScaleLog({
      date: '15/11/2026',
      weight: 84.4,
      bmr: 1885,
    });

    // Wait for microtask flush of backup write
    await Promise.resolve();
    const backup = await AsyncStorage.getItem('@gymnam/scale_logs_v1');
    expect(backup).toBeTruthy();

    // Simulate empty Zustand in-memory state and recover from backup
    useAppStore.setState({ scaleLogs: [], currentBMR: 1857 });
    await useAppStore.getState().hydrateExternalStorage();

    expect(useAppStore.getState().scaleLogs).toHaveLength(1);
    expect(useAppStore.getState().scaleLogs[0].date).toBe('2026-11-15');
    expect(useAppStore.getState().currentBMR).toBe(1885);
  });

  it('recomputes currentBMR when the newest scale log is deleted', () => {
    useAppStore.getState().addScaleLog({ date: '2026-12-10', weight: 83, bmr: 1850 });
    useAppStore.getState().addScaleLog({ date: '2026-11-10', weight: 85, bmr: 1900 });

    const newestId = useAppStore.getState().scaleLogs[0].id;
    useAppStore.getState().deleteScaleLog(newestId);

    expect(useAppStore.getState().scaleLogs).toHaveLength(1);
    expect(useAppStore.getState().currentBMR).toBe(1900);
  });

  it('deduplicates and normalizes legacy scale logs cleanly', () => {
    const normalized = normalizeAndSortScaleLogs([
      { id: 'a', date: '02/09/2026', weight: 87, bmr: 1920, createdAt: 1 },
      { id: 'b', date: '2026-12-01', weight: 84, bmr: 1870, createdAt: 2 },
      { id: 'a', date: '02/09/2026', weight: 87, bmr: 1920, createdAt: 1 },
    ]);

    expect(normalized).toHaveLength(2);
    expect(normalized.map((l) => l.date)).toEqual(['2026-12-01', '2026-09-02']);
  });
});
