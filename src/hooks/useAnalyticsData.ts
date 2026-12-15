import { useMemo } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { TimeFilter } from '@/types';
import { groupFoodRowsByDate, groupSportRowsByDate } from '@/services/sheetsService';
import {
  buildDailyEnergyRecords,
  buildSingleDayEnergyRecord,
  getActiveBmrInfo,
} from '@/services/energyCalculator';
import {
  computePeriodEnergyStats,
  computeStepsStats,
  isDateInFilter,
} from '@/services/analyticsService';

/**
 * Shared analytics hook that derives grouped Sheets data, energy records,
 * single-day record, period stats, and step stats from the Zustand store.
 */
export function useAnalyticsData(filter: TimeFilter, selectedDate: string) {
  const sportRows = useAppStore((s) => s.sportRows);
  const foodRows = useAppStore((s) => s.foodRows);
  const scaleLogs = useAppStore((s) => s.scaleLogs);
  const settingsBMR = useAppStore((s) => s.settingsBMR);
  const targetSteps = useAppStore((s) => s.targetSteps);
  const isSyncing = useAppStore((s) => s.isSyncing);
  const syncFromSheets = useAppStore((s) => s.syncFromSheets);

  const isDayMode = filter === 'day';

  const sportByDate = useMemo(() => groupSportRowsByDate(sportRows), [sportRows]);
  const foodByDate = useMemo(() => groupFoodRowsByDate(foodRows), [foodRows]);

  const allEnergyRecords = useMemo(
    () => buildDailyEnergyRecords(sportByDate, foodByDate, scaleLogs, settingsBMR),
    [sportByDate, foodByDate, scaleLogs, settingsBMR]
  );

  const singleDayRecord = useMemo(
    () =>
      isDayMode
        ? buildSingleDayEnergyRecord(
            selectedDate,
            sportByDate,
            foodByDate,
            scaleLogs,
            settingsBMR
          )
        : null,
    [isDayMode, selectedDate, sportByDate, foodByDate, scaleLogs, settingsBMR]
  );

  const filteredRecords = useMemo(
    () =>
      allEnergyRecords.filter((r) => isDateInFilter(r.date, filter, undefined, selectedDate)),
    [allEnergyRecords, filter, selectedDate]
  );

  const periodStats = useMemo(
    () => computePeriodEnergyStats(filteredRecords),
    [filteredRecords]
  );

  const stepsStats = useMemo(
    () => computeStepsStats(filteredRecords, targetSteps),
    [filteredRecords, targetSteps]
  );

  const activeBmr = useMemo(
    () => getActiveBmrInfo(scaleLogs, settingsBMR),
    [scaleLogs, settingsBMR]
  );

  const refresh = () => {
    void syncFromSheets();
  };

  return {
    sportRows,
    foodRows,
    scaleLogs,
    settingsBMR,
    targetSteps,
    isSyncing,
    isDayMode,
    sportByDate,
    foodByDate,
    allEnergyRecords,
    singleDayRecord,
    filteredRecords,
    periodStats,
    stepsStats,
    activeBmr,
    refresh,
  };
}
