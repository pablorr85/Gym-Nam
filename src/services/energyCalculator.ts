import {
  DailyEnergyRecord,
  DailyFoodSummary,
  DailySportSummary,
  ScaleLog,
} from '@/types';

/**
 * Tunable energy estimation constants.
 * Adjust these factors directly to fine-tune TDEE calculations.
 */
export const ENERGY_CONFIG = {
  /** Fallback Basal Metabolic Rate (kcal/day) if no bioimpedance or settings value exists */
  DEFAULT_BMR_KCAL: 1857,
  /** Fallback body weight (kg) used for NEAT step calculations if no weight is recorded */
  FALLBACK_WEIGHT_KG: 84,
  /** NEAT factor: kcal_pasos = Pasos_Diarios * (peso_kg * 0.00057) (~48 kcal / 1000 steps at 84 kg) */
  STEPS_KCAL_PER_KG_FACTOR: 0.00057,
  /** Base calories burned for an active Gym strength session */
  GYM_BASE_KCAL: 180,
  /** Base calories burned for an active Home (Casa) session (dumbbells/ab-wheel/gripper) */
  HOME_BASE_KCAL: 110,
  /** Proportional bonus per kg of total session tonnage (Series * Repeticiones * Peso_kg) */
  VOLUME_KCAL_FACTOR: 0.015,
  /** Cap for the tonnage bonus to keep heavy leg/back sessions realistic */
  MAX_VOLUME_BONUS_KCAL: 250,
} as const;

export interface ActiveBmrInfo {
  bmr: number;
  source: 'bioimpedance' | 'settings';
  scaleDate: string | null;
}

/**
 * Returns the currently active BMR: latest valid bioimpedance reading if present,
 * otherwise the configurable Settings BMR (default 1857 kcal).
 */
export const getActiveBmrInfo = (
  scaleLogs: ScaleLog[],
  settingsBmr?: number
): ActiveBmrInfo => {
  const validLogs = scaleLogs
    .filter((log) => Number.isFinite(log.bmr) && log.bmr > 0)
    .sort((a, b) => b.date.localeCompare(a.date));

  if (validLogs.length > 0) {
    return {
      bmr: Math.round(validLogs[0].bmr),
      source: 'bioimpedance',
      scaleDate: validLogs[0].date,
    };
  }

  const fallback =
    settingsBmr && Number.isFinite(settingsBmr) && settingsBmr > 0
      ? Math.round(settingsBmr)
      : ENERGY_CONFIG.DEFAULT_BMR_KCAL;

  return {
    bmr: fallback,
    source: 'settings',
    scaleDate: null,
  };
};

/**
 * Resolves the BMR for a specific date:
 * 1) Most recent bioimpedance log on or before `date`
 * 2) Otherwise latest bioimpedance log overall
 * 3) Otherwise Settings BMR (default 1857 kcal)
 */
export const resolveBmrForDate = (
  date: string,
  scaleLogs: ScaleLog[],
  settingsBmr?: number
): { bmr: number; source: 'bioimpedance' | 'settings' } => {
  const validLogs = scaleLogs
    .filter((log) => Number.isFinite(log.bmr) && log.bmr > 0)
    .sort((a, b) => b.date.localeCompare(a.date));

  if (validLogs.length > 0) {
    const onOrBefore = validLogs.find((log) => log.date <= date);
    const selected = onOrBefore ?? validLogs[0];
    return {
      bmr: Math.round(selected.bmr),
      source: 'bioimpedance',
    };
  }

  const fallback =
    settingsBmr && Number.isFinite(settingsBmr) && settingsBmr > 0
      ? Math.round(settingsBmr)
      : ENERGY_CONFIG.DEFAULT_BMR_KCAL;

  return {
    bmr: fallback,
    source: 'settings',
  };
};

/**
 * Resolves reference body weight (kg) for a specific date:
 * 1) Same-day bioimpedance reading
 * 2) Same-day Sheet `Peso_Corporal_kg`
 * 3) Most recent prior (<= date) bioimpedance or Sheet weight
 * 4) Latest overall bioimpedance or Sheet weight
 * 5) Fallback reference weight (84 kg)
 */
export const resolveWeightForDate = (
  date: string,
  scaleLogs: ScaleLog[],
  sportByDate: Record<string, DailySportSummary>
): { weightKg: number; source: 'bioimpedance' | 'sheet' | 'fallback' } => {
  const scaleSorted = scaleLogs
    .filter((s) => Number.isFinite(s.weight) && s.weight > 0)
    .sort((a, b) => b.date.localeCompare(a.date));

  const sameDayScale = scaleSorted.find((s) => s.date === date);
  if (sameDayScale) {
    return { weightKg: sameDayScale.weight, source: 'bioimpedance' };
  }

  const sameDaySheetWeight = sportByDate[date]?.sheetBodyWeightKg ?? null;
  if (sameDaySheetWeight !== null && sameDaySheetWeight > 0) {
    return { weightKg: sameDaySheetWeight, source: 'sheet' };
  }

  // Merge all known weight points to pick the closest prior reading
  const allWeights: { date: string; weight: number; source: 'bioimpedance' | 'sheet' }[] = [];

  for (const s of scaleSorted) {
    allWeights.push({ date: s.date, weight: s.weight, source: 'bioimpedance' });
  }
  for (const day of Object.values(sportByDate)) {
    if (day.sheetBodyWeightKg !== null && day.sheetBodyWeightKg > 0) {
      allWeights.push({ date: day.date, weight: day.sheetBodyWeightKg, source: 'sheet' });
    }
  }

  // Sort descending by date; on ties, prefer bioimpedance
  allWeights.sort((a, b) => {
    const cmp = b.date.localeCompare(a.date);
    if (cmp !== 0) return cmp;
    return a.source === 'bioimpedance' ? -1 : 1;
  });

  const prior = allWeights.find((w) => w.date <= date);
  if (prior) {
    return { weightKg: prior.weight, source: prior.source };
  }

  if (allWeights.length > 0) {
    return { weightKg: allWeights[0].weight, source: allWeights[0].source };
  }

  return { weightKg: ENERGY_CONFIG.FALLBACK_WEIGHT_KG, source: 'fallback' };
};

/**
 * NEAT expenditure from daily steps adjusted by body weight:
 * kcal_pasos = Pasos_Diarios * (peso_kg * 0.00057)
 */
export const calculateStepCalories = (steps: number, weightKg: number): number => {
  if (!Number.isFinite(steps) || steps <= 0) return 0;
  const safeWeight =
    Number.isFinite(weightKg) && weightKg > 0 ? weightKg : ENERGY_CONFIG.FALLBACK_WEIGHT_KG;
  return Math.round(steps * (safeWeight * ENERGY_CONFIG.STEPS_KCAL_PER_KG_FACTOR));
};

/**
 * Strength training expenditure (Gym & Casa; ignores Descanso):
 * Base per active session type + min(tonnage * 0.015, 250)
 */
export const calculateWorkoutCalories = (
  sportDay?: DailySportSummary
): { total: number; base: number; volumeBonus: number; volumeKg: number } => {
  if (!sportDay || (!sportDay.hasGym && !sportDay.hasHome)) {
    return { total: 0, base: 0, volumeBonus: 0, volumeKg: 0 };
  }

  let base = 0;
  if (sportDay.hasGym) base += ENERGY_CONFIG.GYM_BASE_KCAL;
  if (sportDay.hasHome) base += ENERGY_CONFIG.HOME_BASE_KCAL;

  const volumeKg = Math.max(0, sportDay.totalVolumeKg || 0);
  const rawBonus = Math.round(volumeKg * ENERGY_CONFIG.VOLUME_KCAL_FACTOR);
  const volumeBonus = Math.min(rawBonus, ENERGY_CONFIG.MAX_VOLUME_BONUS_KCAL);

  return {
    total: base + volumeBonus,
    base,
    volumeBonus,
    volumeKg,
  };
};

/**
 * Builds a DailyEnergyRecord for a specific date, even if no Sheet rows exist yet
 * for that day (e.g. opening "HOY" before logging meals or steps).
 */
export const buildSingleDayEnergyRecord = (
  date: string,
  sportByDate: Record<string, DailySportSummary>,
  foodByDate: Record<string, DailyFoodSummary>,
  scaleLogs: ScaleLog[],
  settingsBmr?: number
): DailyEnergyRecord => {
  const sport = sportByDate[date];
  const food = foodByDate[date];

  const { bmr, source: bmrSource } = resolveBmrForDate(date, scaleLogs, settingsBmr);
  const { weightKg: referenceWeightKg, source: weightSource } = resolveWeightForDate(
    date,
    scaleLogs,
    sportByDate
  );

  const steps = sport?.steps ?? 0;
  const stepCalories = calculateStepCalories(steps, referenceWeightKg);
  const workout = calculateWorkoutCalories(sport);

  const totalBurned = bmr + stepCalories + workout.total;

  const hasFoodLog = Boolean(food && food.meals.length > 0);
  const foodCalories = food?.calories ?? 0;
  const foodProtein = food?.protein ?? 0;
  const foodCarbs = food?.carbs ?? 0;
  const foodFats = food?.fats ?? 0;
  const hadAlcohol = food?.hadAlcohol ?? false;

  // Balance_Neto = Calorias_Ingeridas - Gasto_Total_Estimado
  // Negativo = déficit, Positivo = superávit
  const netBalance = Math.round(foodCalories - totalBurned);

  return {
    date,
    bmr,
    bmrSource,
    referenceWeightKg,
    weightSource,
    steps,
    stepCalories,
    workoutCalories: workout.total,
    workoutBaseCalories: workout.base,
    workoutVolumeBonusCalories: workout.volumeBonus,
    workoutVolumeKg: workout.volumeKg,
    totalBurned,
    foodCalories,
    foodProtein,
    foodCarbs,
    foodFats,
    hasFoodLog,
    hadAlcohol,
    isTrainingDay: Boolean(sport && (sport.hasGym || sport.hasHome)),
    hasGym: Boolean(sport?.hasGym),
    hasHome: Boolean(sport?.hasHome),
    netBalance,
    isDeficit: netBalance <= 0,
  };
};

/**
 * Builds the complete daily energy timeline combining Deporte, Comida, and Bioimpedance Scale logs.
 * Returns records sorted ascending by date (YYYY-MM-DD).
 */
export const buildDailyEnergyRecords = (
  sportByDate: Record<string, DailySportSummary>,
  foodByDate: Record<string, DailyFoodSummary>,
  scaleLogs: ScaleLog[],
  settingsBmr?: number
): DailyEnergyRecord[] => {
  const dateSet = new Set<string>();
  for (const d of Object.keys(sportByDate)) dateSet.add(d);
  for (const d of Object.keys(foodByDate)) dateSet.add(d);

  const sortedDates = Array.from(dateSet).sort((a, b) => a.localeCompare(b));

  return sortedDates.map((date) =>
    buildSingleDayEnergyRecord(date, sportByDate, foodByDate, scaleLogs, settingsBmr)
  );
};
