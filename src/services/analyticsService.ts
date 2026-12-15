import {
  AlcoholStats,
  CombinedBodyPoint,
  DailyEnergyRecord,
  DailySportSummary,
  ExerciseProgressPoint,
  ExerciseProgressStat,
  MuscleVolumeStat,
  PeriodEnergyStats,
  ScaleLog,
  SportRow,
  TimeFilter,
  TrainingVsRestComparison,
} from '@/types';

export const formatDateYMD = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const getTodayDateString = (): string => formatDateYMD(new Date());

/**
 * Shifts a YYYY-MM-DD date string by deltaDays safely (noon anchor avoids DST glitches).
 */
export const shiftDateYMD = (dateStr: string, deltaDays: number): string => {
  const d = new Date(`${dateStr}T12:00:00`);
  if (Number.isNaN(d.getTime())) return getTodayDateString();
  d.setDate(d.getDate() + deltaDays);
  return formatDateYMD(d);
};

/**
 * Returns the inclusive start date (YYYY-MM-DD) for a TimeFilter, or null for 'all'.
 * - 'day': exact selectedDate (or today)
 * - 'week': Monday of the current ISO week
 * - 'month30': Last 30 days (today - 29 days)
 * - 'year': Jan 1 of the current year
 * - 'all': null (no lower bound)
 */
export const getFilterStartDate = (
  filter: TimeFilter,
  referenceDate: Date = new Date(),
  selectedDate?: string
): string | null => {
  if (filter === 'all') return null;

  if (filter === 'day') {
    return selectedDate || formatDateYMD(referenceDate);
  }

  const ref = new Date(
    referenceDate.getFullYear(),
    referenceDate.getMonth(),
    referenceDate.getDate()
  );

  if (filter === 'week') {
    const dayOfWeek = ref.getDay(); // 0 = Sun, 1 = Mon, ...
    const diffToMonday = dayOfWeek === 0 ? 6 : dayOfWeek - 1;
    ref.setDate(ref.getDate() - diffToMonday);
    return formatDateYMD(ref);
  }

  if (filter === 'month30') {
    ref.setDate(ref.getDate() - 29);
    return formatDateYMD(ref);
  }

  // 'year'
  return `${ref.getFullYear()}-01-01`;
};

export const isDateInFilter = (
  dateStr: string,
  filter: TimeFilter,
  referenceDate: Date = new Date(),
  selectedDate?: string
): boolean => {
  if (filter === 'day') {
    const target = selectedDate || formatDateYMD(referenceDate);
    return dateStr === target;
  }
  const start = getFilterStartDate(filter, referenceDate, selectedDate);
  if (!start) return true;
  return dateStr >= start;
};

export const TIME_FILTER_LABELS: Record<TimeFilter, string> = {
  day: 'Hoy',
  week: 'Semana',
  month30: '30 días',
  year: 'Año',
  all: 'Todo',
};

/**
 * Computes average energy balance, TDEE breakdown, accumulated net balance,
 * and macronutrient gram + caloric percentage split.
 */
export const computePeriodEnergyStats = (
  records: DailyEnergyRecord[]
): PeriodEnergyStats => {
  const daysTotal = records.length;
  const foodDays = records.filter((r) => r.hasFoodLog);
  const daysWithFood = foodDays.length;
  const daysWithSteps = records.filter((r) => r.steps > 0).length;

  // Use foodDays for TDEE averages when available so avgFood - avgTotalBurned === avgNetBalance
  const energyBasis = daysWithFood > 0 ? foodDays : records;
  const basisCount = energyBasis.length;

  const avgBmr =
    basisCount > 0
      ? Math.round(energyBasis.reduce((s, r) => s + r.bmr, 0) / basisCount)
      : 0;
  const avgStepCalories =
    basisCount > 0
      ? Math.round(energyBasis.reduce((s, r) => s + r.stepCalories, 0) / basisCount)
      : 0;
  const avgWorkoutCalories =
    basisCount > 0
      ? Math.round(energyBasis.reduce((s, r) => s + r.workoutCalories, 0) / basisCount)
      : 0;
  const avgTotalBurned = avgBmr + avgStepCalories + avgWorkoutCalories;

  const avgFoodCalories =
    daysWithFood > 0
      ? Math.round(foodDays.reduce((s, r) => s + r.foodCalories, 0) / daysWithFood)
      : 0;

  const accumulatedNetBalance =
    daysWithFood > 0
      ? Math.round(foodDays.reduce((s, r) => s + r.netBalance, 0))
      : 0;

  const avgNetBalance =
    daysWithFood > 0 ? Math.round(accumulatedNetBalance / daysWithFood) : 0;

  const avgProtein =
    daysWithFood > 0
      ? Number((foodDays.reduce((s, r) => s + r.foodProtein, 0) / daysWithFood).toFixed(1))
      : 0;
  const avgCarbs =
    daysWithFood > 0
      ? Number((foodDays.reduce((s, r) => s + r.foodCarbs, 0) / daysWithFood).toFixed(1))
      : 0;
  const avgFats =
    daysWithFood > 0
      ? Number((foodDays.reduce((s, r) => s + r.foodFats, 0) / daysWithFood).toFixed(1))
      : 0;

  // Caloric split: Protein 4 kcal/g, Carbs 4 kcal/g, Fats 9 kcal/g
  const pKcal = avgProtein * 4;
  const cKcal = avgCarbs * 4;
  const fKcal = avgFats * 9;
  const totalMacroKcal = pKcal + cKcal + fKcal;

  let proteinPctKcal = 0;
  let carbsPctKcal = 0;
  let fatsPctKcal = 0;

  if (totalMacroKcal > 0) {
    proteinPctKcal = Math.round((pKcal / totalMacroKcal) * 100);
    carbsPctKcal = Math.round((cKcal / totalMacroKcal) * 100);
    fatsPctKcal = Math.max(0, 100 - proteinPctKcal - carbsPctKcal);
  }

  return {
    daysTotal,
    daysWithFood,
    daysWithSteps,
    avgBmr,
    avgStepCalories,
    avgWorkoutCalories,
    avgTotalBurned,
    avgFoodCalories,
    avgNetBalance,
    accumulatedNetBalance,
    avgProtein,
    avgCarbs,
    avgFats,
    proteinPctKcal,
    carbsPctKcal,
    fatsPctKcal,
  };
};

/**
 * Combines body weight & composition from Bioimpedance Scale logs + Sheet Peso_Corporal_kg.
 * Bioimpedance takes precedence when both exist on the same date.
 */
export const buildCombinedBodySeries = (
  scaleLogs: ScaleLog[],
  sportByDate: Record<string, DailySportSummary>,
  filter: TimeFilter,
  referenceDate: Date = new Date()
): CombinedBodyPoint[] => {
  const byDate = new Map<string, CombinedBodyPoint>();

  // Add Sheet weights first
  for (const day of Object.values(sportByDate)) {
    if (
      day.sheetBodyWeightKg !== null &&
      day.sheetBodyWeightKg > 0 &&
      isDateInFilter(day.date, filter, referenceDate)
    ) {
      byDate.set(day.date, {
        date: day.date,
        weightKg: Number(day.sheetBodyWeightKg.toFixed(1)),
        source: 'sheet',
      });
    }
  }

  // Overlay Bioimpedance Scale logs (takes priority & adds body composition metrics)
  const sortedScale = [...scaleLogs].sort((a, b) => a.createdAt - b.createdAt);
  for (const log of sortedScale) {
    if (log.weight > 0 && isDateInFilter(log.date, filter, referenceDate)) {
      byDate.set(log.date, {
        date: log.date,
        weightKg: Number(log.weight.toFixed(1)),
        source: 'bioimpedance',
        bodyFat: log.bodyFat,
        skeletalMuscleMass: log.skeletalMuscleMass,
        muscleMass: log.muscleMass,
        visceralFat: log.visceralFat,
        bodyWaterPct: log.bodyWaterPct,
        bmr: log.bmr,
      });
    }
  }

  return Array.from(byDate.values()).sort((a, b) => a.date.localeCompare(b.date));
};

/**
 * Computes alcohol-free streak (current & best) and weekly/monthly/period alcohol-free percentages.
 */
export const computeAlcoholStats = (
  allRecords: DailyEnergyRecord[],
  filteredRecords: DailyEnergyRecord[],
  referenceDate: Date = new Date()
): AlcoholStats => {
  const allFoodDays = allRecords
    .filter((r) => r.hasFoodLog)
    .sort((a, b) => a.date.localeCompare(b.date));

  let bestStreakDays = 0;
  let runningStreak = 0;
  for (const day of allFoodDays) {
    if (!day.hadAlcohol) {
      runningStreak += 1;
      if (runningStreak > bestStreakDays) bestStreakDays = runningStreak;
    } else {
      runningStreak = 0;
    }
  }
  const currentStreakDays = runningStreak;

  const ref = new Date(
    referenceDate.getFullYear(),
    referenceDate.getMonth(),
    referenceDate.getDate()
  );

  const weekStartDate = new Date(ref);
  weekStartDate.setDate(weekStartDate.getDate() - 6);
  const weekStart = formatDateYMD(weekStartDate);

  const monthStartDate = new Date(ref);
  monthStartDate.setDate(monthStartDate.getDate() - 29);
  const monthStart = formatDateYMD(monthStartDate);

  const weeklyDays = allFoodDays.filter((d) => d.date >= weekStart);
  const weeklyAlcoholDays = weeklyDays.filter((d) => d.hadAlcohol).length;
  const weeklyTrackedDays = weeklyDays.length;
  const weeklyFreePct =
    weeklyTrackedDays > 0
      ? Math.round(((weeklyTrackedDays - weeklyAlcoholDays) / weeklyTrackedDays) * 100)
      : 100;

  const monthlyDays = allFoodDays.filter((d) => d.date >= monthStart);
  const monthlyAlcoholDays = monthlyDays.filter((d) => d.hadAlcohol).length;
  const monthlyTrackedDays = monthlyDays.length;
  const monthlyFreePct =
    monthlyTrackedDays > 0
      ? Math.round(((monthlyTrackedDays - monthlyAlcoholDays) / monthlyTrackedDays) * 100)
      : 100;

  const periodFoodDays = filteredRecords.filter((r) => r.hasFoodLog);
  const periodAlcoholDays = periodFoodDays.filter((d) => d.hadAlcohol).length;
  const periodFreePct =
    periodFoodDays.length > 0
      ? Math.round(((periodFoodDays.length - periodAlcoholDays) / periodFoodDays.length) * 100)
      : 100;

  return {
    currentStreakDays,
    bestStreakDays,
    weeklyFreePct,
    weeklyAlcoholDays,
    weeklyTrackedDays,
    monthlyFreePct,
    monthlyAlcoholDays,
    monthlyTrackedDays,
    periodFreePct,
    periodAlcoholDays,
  };
};

/**
 * Computes daily step average, goal compliance, and best day within the filtered records.
 */
export const computeStepsStats = (
  filteredRecords: DailyEnergyRecord[],
  targetSteps: number
) => {
  const safeTarget = Math.max(1000, targetSteps || 10000);
  const daysWithSteps = filteredRecords.filter((r) => r.steps > 0);
  const trackedCount = daysWithSteps.length;

  const totalSteps = daysWithSteps.reduce((sum, r) => sum + r.steps, 0);
  const avgSteps = trackedCount > 0 ? Math.round(totalSteps / trackedCount) : 0;
  const daysMeetingGoal = daysWithSteps.filter((r) => r.steps >= safeTarget).length;
  const goalCompliancePct =
    trackedCount > 0 ? Math.round((daysMeetingGoal / trackedCount) * 100) : 0;
  const avgGoalRatioPct = Math.min(100, Math.round((avgSteps / safeTarget) * 100));
  const bestDay = daysWithSteps.reduce<DailyEnergyRecord | null>(
    (best, cur) => (!best || cur.steps > best.steps ? cur : best),
    null
  );

  return {
    trackedCount,
    totalSteps,
    avgSteps,
    daysMeetingGoal,
    goalCompliancePct,
    avgGoalRatioPct,
    bestSteps: bestDay?.steps ?? 0,
    bestDate: bestDay?.date ?? null,
    targetSteps: safeTarget,
  };
};

/**
 * Computes Gym vs Casa session frequency.
 */
export const computeSessionFrequency = (filteredSportDays: DailySportSummary[]) => {
  const gymSessions = filteredSportDays.filter((d) => d.hasGym).length;
  const homeSessions = filteredSportDays.filter((d) => d.hasHome).length;
  const restDays = filteredSportDays.filter((d) => d.isRestDay).length;
  const activeDays = filteredSportDays.filter((d) => d.hasGym || d.hasHome).length;
  const totalSessions = gymSessions + homeSessions;

  let sessionsPerWeek = 0;
  if (filteredSportDays.length > 0 && totalSessions > 0) {
    const dates = filteredSportDays.map((d) => d.date).sort();
    const first = new Date(dates[0] + 'T12:00:00').getTime();
    const last = new Date(dates[dates.length - 1] + 'T12:00:00').getTime();
    const spanWeeks = Math.max(1, (last - first) / (1000 * 60 * 60 * 24 * 7) + 1 / 7);
    sessionsPerWeek = Number((totalSessions / spanWeeks).toFixed(1));
  }

  return {
    gymSessions,
    homeSessions,
    restDays,
    activeDays,
    totalSessions,
    sessionsPerWeek,
  };
};

/**
 * Computes total volume moved (kg) per muscle group (ignoring Descanso).
 */
export const computeVolumeByMuscleGroup = (filteredSportRows: SportRow[]): MuscleVolumeStat[] => {
  const map = new Map<
    string,
    { totalVolumeKg: number; totalSets: number; dates: Set<string> }
  >();

  for (const row of filteredSportRows) {
    if (row.tipoSesion === 'Descanso') continue;
    const group = row.grupoMuscular.trim();
    if (!group) continue;

    const existing = map.get(group) ?? {
      totalVolumeKg: 0,
      totalSets: 0,
      dates: new Set<string>(),
    };

    existing.totalVolumeKg += row.series * row.repeticiones * row.pesoKg;
    existing.totalSets += row.series;
    existing.dates.add(row.fecha);
    map.set(group, existing);
  }

  const grandTotal = Array.from(map.values()).reduce((s, v) => s + v.totalVolumeKg, 0);

  return Array.from(map.entries())
    .map(([muscleGroup, data]) => ({
      muscleGroup,
      totalVolumeKg: Math.round(data.totalVolumeKg),
      totalSets: data.totalSets,
      sessionsCount: data.dates.size,
      sharePct:
        grandTotal > 0 ? Math.round((data.totalVolumeKg / grandTotal) * 100) : 0,
    }))
    .sort((a, b) => b.totalVolumeKg - a.totalVolumeKg);
};

/**
 * Epley 1RM estimation formula: peso * (1 + reps / 30), or peso if reps <= 1.
 */
export const estimate1RM = (weightKg: number, reps: number): number => {
  if (weightKg <= 0) return 0;
  if (reps <= 1) return Number(weightKg.toFixed(1));
  return Number((weightKg * (1 + reps / 30)).toFixed(1));
};

/**
 * Computes max weight & estimated 1RM progression per exercise.
 */
export const computeExerciseProgress = (
  filteredSportRows: SportRow[]
): ExerciseProgressStat[] => {
  const byExercise = new Map<
    string,
    {
      muscleGroup: string;
      byDate: Map<string, ExerciseProgressPoint>;
    }
  >();

  for (const row of filteredSportRows) {
    if (row.tipoSesion === 'Descanso') continue;
    const name = row.ejercicio.trim();
    if (!name) continue;

    let entry = byExercise.get(name);
    if (!entry) {
      entry = {
        muscleGroup: row.grupoMuscular.trim() || 'General',
        byDate: new Map<string, ExerciseProgressPoint>(),
      };
      byExercise.set(name, entry);
    }

    const row1RM = estimate1RM(row.pesoKg, row.repeticiones);
    const rowVol = Math.round(row.series * row.repeticiones * row.pesoKg);
    const existingDay = entry.byDate.get(row.fecha);

    if (!existingDay) {
      entry.byDate.set(row.fecha, {
        date: row.fecha,
        maxWeightKg: row.pesoKg,
        bestSetReps: row.repeticiones,
        estimated1RM: row1RM,
        volumeKg: rowVol,
      });
    } else {
      existingDay.volumeKg += rowVol;
      if (row.pesoKg > existingDay.maxWeightKg) {
        existingDay.maxWeightKg = row.pesoKg;
      }
      if (row1RM > existingDay.estimated1RM) {
        existingDay.estimated1RM = row1RM;
        existingDay.bestSetReps = row.repeticiones;
      }
    }
  }

  return Array.from(byExercise.entries())
    .map(([exercise, data]) => {
      const history = Array.from(data.byDate.values()).sort((a, b) =>
        a.date.localeCompare(b.date)
      );
      const first = history[0];
      const latest = history[history.length - 1];
      const bestWeightKg = history.reduce((max, h) => Math.max(max, h.maxWeightKg), 0);
      const best1RM = history.reduce((max, h) => Math.max(max, h.estimated1RM), 0);
      const delta1RM =
        history.length >= 2 && first.estimated1RM > 0
          ? Number((latest.estimated1RM - first.estimated1RM).toFixed(1))
          : null;

      return {
        exercise,
        muscleGroup: data.muscleGroup,
        sessionsCount: history.length,
        latestWeightKg: latest?.maxWeightKg ?? 0,
        bestWeightKg,
        latest1RM: latest?.estimated1RM ?? 0,
        best1RM,
        delta1RM,
        history,
      };
    })
    .sort((a, b) => b.sessionsCount - a.sessionsCount || b.best1RM - a.best1RM);
};

/**
 * Compares nutrition intake & energy balance on training days (Gym/Casa) vs rest days.
 */
export const computeTrainingVsRestComparison = (
  filteredRecords: DailyEnergyRecord[]
): TrainingVsRestComparison => {
  const foodDays = filteredRecords.filter((r) => r.hasFoodLog);
  const training = foodDays.filter((r) => r.isTrainingDay);
  const rest = foodDays.filter((r) => !r.isTrainingDay);

  const avg = (list: DailyEnergyRecord[], pick: (r: DailyEnergyRecord) => number) =>
    list.length > 0 ? Math.round(list.reduce((s, r) => s + pick(r), 0) / list.length) : 0;

  return {
    trainingDaysCount: training.length,
    trainingAvgCalories: avg(training, (r) => r.foodCalories),
    trainingAvgBurned: avg(training, (r) => r.totalBurned),
    trainingAvgBalance: avg(training, (r) => r.netBalance),
    trainingAvgProtein: avg(training, (r) => r.foodProtein),
    restDaysCount: rest.length,
    restAvgCalories: avg(rest, (r) => r.foodCalories),
    restAvgBurned: avg(rest, (r) => r.totalBurned),
    restAvgBalance: avg(rest, (r) => r.netBalance),
    restAvgProtein: avg(rest, (r) => r.foodProtein),
  };
};
