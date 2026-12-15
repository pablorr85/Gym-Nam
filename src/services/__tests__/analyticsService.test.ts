import {
  buildCombinedBodySeries,
  computeAlcoholStats,
  computeExerciseProgress,
  computePeriodEnergyStats,
  computeSessionFrequency,
  computeStepsStats,
  computeTrainingVsRestComparison,
  computeVolumeByMuscleGroup,
  estimate1RM,
  getFilterDateRange,
  isCurrentPeriod,
  isDateInFilter,
  shiftAnchorByPeriod,
  shiftDateYMD,
} from '@/services/analyticsService';
import { DailyEnergyRecord, DailySportSummary, ScaleLog, SportRow } from '@/types';

describe('analyticsService', () => {
  const refDate = new Date('2026-12-10T12:00:00');

  it('shifts YYYY-MM-DD dates and evaluates time filters accurately', () => {
    expect(shiftDateYMD('2026-12-10', -1)).toBe('2026-12-09');
    expect(shiftDateYMD('2026-12-10', 1)).toBe('2026-12-11');

    expect(isDateInFilter('2026-12-10', 'day', refDate, '2026-12-10')).toBe(true);
    expect(isDateInFilter('2026-12-09', 'day', refDate, '2026-12-10')).toBe(false);
    expect(isDateInFilter('2026-12-07', 'week', refDate)).toBe(true); // Monday of ISO week
    expect(isDateInFilter('2026-12-06', 'week', refDate)).toBe(false); // Previous Sunday
    expect(isDateInFilter('2026-11-11', 'month30', refDate)).toBe(true);
    expect(isDateInFilter('2026-01-01', 'year', refDate)).toBe(true);
    expect(isDateInFilter('2024-05-01', 'all', refDate)).toBe(true);

    // Bounded ranges for navigated past periods (week, 30d, year)
    expect(getFilterDateRange('week', '2026-12-03')).toEqual({
      start: '2026-11-30',
      end: '2026-12-06',
    });
    expect(isDateInFilter('2026-12-08', 'week', refDate, '2026-12-03')).toBe(false);
    expect(isDateInFilter('2026-12-02', 'week', refDate, '2026-12-03')).toBe(true);

    expect(shiftAnchorByPeriod('2026-12-10', 'week', -1, '2026-12-10')).toBe('2026-12-03');
    expect(shiftAnchorByPeriod('2026-12-10', 'month30', -1, '2026-12-10')).toBe('2026-11-10');
    expect(shiftAnchorByPeriod('2026-12-10', 'year', -1, '2026-12-10')).toBe('2025-12-10');
    expect(isCurrentPeriod('year', '2025-12-10', '2026-12-10')).toBe(false);
    expect(isCurrentPeriod('year', '2026-01-01', '2026-12-10')).toBe(true);
  });

  it('estimates 1RM using Epley formula', () => {
    expect(estimate1RM(100, 1)).toBe(100);
    expect(estimate1RM(80.5, 8)).toBe(102);
    expect(estimate1RM(0, 10)).toBe(0);
  });

  it('computes muscle group tonnage, exercise progression, and session frequency', () => {
    const sportRows: SportRow[] = [
      {
        fecha: '2026-12-01',
        semanaIso: 49,
        tipoSesion: 'Gym',
        grupoMuscular: 'Pecho',
        ejercicio: 'Press Banca',
        series: 4,
        repeticiones: 8,
        pesoKg: 80,
        pasosDiarios: 10000,
        pesoCorporalKg: 84,
        notas: '',
      },
      {
        fecha: '2026-12-08',
        semanaIso: 50,
        tipoSesion: 'Gym',
        grupoMuscular: 'Pecho',
        ejercicio: 'Press Banca',
        series: 4,
        repeticiones: 8,
        pesoKg: 85,
        pasosDiarios: 11000,
        pesoCorporalKg: null,
        notas: '',
      },
      {
        fecha: '2026-12-09',
        semanaIso: 50,
        tipoSesion: 'Casa',
        grupoMuscular: 'Espalda',
        ejercicio: 'Remo Mancuerna',
        series: 4,
        repeticiones: 12,
        pesoKg: 30,
        pasosDiarios: 9000,
        pesoCorporalKg: null,
        notas: '',
      },
    ];

    const muscleVol = computeVolumeByMuscleGroup(sportRows);
    expect(muscleVol[0].muscleGroup).toBe('Pecho');
    expect(muscleVol[0].totalVolumeKg).toBe(5280);
    expect(muscleVol[1].muscleGroup).toBe('Espalda');

    const progress = computeExerciseProgress(sportRows);
    const bench = progress.find((e) => e.exercise === 'Press Banca')!;
    expect(bench.bestWeightKg).toBe(85);
    expect(bench.delta1RM).toBeGreaterThan(0);

    const sportDays: DailySportSummary[] = [
      {
        date: '2026-12-08',
        semanaIso: 50,
        sessionTypes: ['Gym'],
        hasGym: true,
        hasHome: false,
        isRestDay: false,
        steps: 11000,
        sheetBodyWeightKg: null,
        exercises: [],
        totalVolumeKg: 2720,
        totalSets: 4,
      },
      {
        date: '2026-12-09',
        semanaIso: 50,
        sessionTypes: ['Casa'],
        hasGym: false,
        hasHome: true,
        isRestDay: false,
        steps: 9000,
        sheetBodyWeightKg: null,
        exercises: [],
        totalVolumeKg: 1440,
        totalSets: 4,
      },
    ];

    const freq = computeSessionFrequency(sportDays);
    expect(freq.gymSessions).toBe(1);
    expect(freq.homeSessions).toBe(1);
    expect(freq.totalSessions).toBe(2);
  });

  it('computes period energy stats, alcohol streak, step compliance, and training vs rest comparison', () => {
    const records: DailyEnergyRecord[] = [
      {
        date: '2026-12-08',
        bmr: 1857,
        bmrSource: 'settings',
        referenceWeightKg: 84,
        weightSource: 'fallback',
        steps: 11000,
        stepCalories: 527,
        workoutCalories: 260,
        workoutBaseCalories: 180,
        workoutVolumeBonusCalories: 80,
        workoutVolumeKg: 5300,
        totalBurned: 2644,
        foodCalories: 2200,
        foodProtein: 160,
        foodCarbs: 220,
        foodFats: 60,
        hasFoodLog: true,
        hadAlcohol: true,
        isTrainingDay: true,
        hasGym: true,
        hasHome: false,
        netBalance: -444,
        isDeficit: true,
      },
      {
        date: '2026-12-09',
        bmr: 1857,
        bmrSource: 'settings',
        referenceWeightKg: 84,
        weightSource: 'fallback',
        steps: 8500,
        stepCalories: 407,
        workoutCalories: 0,
        workoutBaseCalories: 0,
        workoutVolumeBonusCalories: 0,
        workoutVolumeKg: 0,
        totalBurned: 2264,
        foodCalories: 1900,
        foodProtein: 140,
        foodCarbs: 180,
        foodFats: 55,
        hasFoodLog: true,
        hadAlcohol: false,
        isTrainingDay: false,
        hasGym: false,
        hasHome: false,
        netBalance: -364,
        isDeficit: true,
      },
      {
        date: '2026-12-10',
        bmr: 1857,
        bmrSource: 'settings',
        referenceWeightKg: 84,
        weightSource: 'fallback',
        steps: 10500,
        stepCalories: 503,
        workoutCalories: 220,
        workoutBaseCalories: 180,
        workoutVolumeBonusCalories: 40,
        workoutVolumeKg: 2600,
        totalBurned: 2580,
        foodCalories: 2100,
        foodProtein: 155,
        foodCarbs: 205,
        foodFats: 58,
        hasFoodLog: true,
        hadAlcohol: false,
        isTrainingDay: true,
        hasGym: true,
        hasHome: false,
        netBalance: -480,
        isDeficit: true,
      },
    ];

    const period = computePeriodEnergyStats(records);
    expect(period.daysWithFood).toBe(3);
    expect(period.accumulatedNetBalance).toBe(-1288);
    expect(period.proteinPctKcal + period.carbsPctKcal + period.fatsPctKcal).toBe(100);

    const alc = computeAlcoholStats(records, records, refDate);
    expect(alc.currentStreakDays).toBe(2);
    expect(alc.bestStreakDays).toBe(2);
    expect(alc.weeklyAlcoholDays).toBe(1);

    const steps = computeStepsStats(records, 10000);
    expect(steps.avgSteps).toBe(10000);
    expect(steps.daysMeetingGoal).toBe(2);

    const cmp = computeTrainingVsRestComparison(records);
    expect(cmp.trainingDaysCount).toBe(2);
    expect(cmp.restDaysCount).toBe(1);
    expect(cmp.trainingAvgCalories).toBe(2150);
    expect(cmp.restAvgCalories).toBe(1900);
  });

  it('merges bioimpedance scale logs over Sheet weights on matching dates', () => {
    const scaleLogs: ScaleLog[] = [
      { id: 's1', date: '2026-12-08', weight: 83.4, bmr: 1880, bodyFat: 16.0, createdAt: 2 },
    ];
    const sportByDate: Record<string, DailySportSummary> = {
      '2026-12-08': {
        date: '2026-12-08',
        semanaIso: 50,
        sessionTypes: ['Gym'],
        hasGym: true,
        hasHome: false,
        isRestDay: false,
        steps: 10000,
        sheetBodyWeightKg: 84.0,
        exercises: [],
        totalVolumeKg: 0,
        totalSets: 0,
      },
      '2026-12-09': {
        date: '2026-12-09',
        semanaIso: 50,
        sessionTypes: ['Descanso'],
        hasGym: false,
        hasHome: false,
        isRestDay: true,
        steps: 8000,
        sheetBodyWeightKg: 83.8,
        exercises: [],
        totalVolumeKg: 0,
        totalSets: 0,
      },
    };

    const series = buildCombinedBodySeries(scaleLogs, sportByDate, 'all', refDate);
    expect(series).toHaveLength(2);
    expect(series[0].source).toBe('bioimpedance');
    expect(series[0].weightKg).toBe(83.4);
    expect(series[1].source).toBe('sheet');
    expect(series[1].weightKg).toBe(83.8);
  });
});
