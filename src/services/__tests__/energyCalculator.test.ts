import {
  buildDailyEnergyRecords,
  buildSingleDayEnergyRecord,
  calculateStepCalories,
  calculateWorkoutCalories,
  ENERGY_CONFIG,
  getActiveBmrInfo,
} from '@/services/energyCalculator';
import { DailyFoodSummary, DailySportSummary, ScaleLog } from '@/types';

describe('energyCalculator', () => {
  const sampleScaleLogs: ScaleLog[] = [
    {
      id: 's_1',
      date: '2026-12-05',
      weight: 84.0,
      bmr: 1890,
      bodyFat: 16.5,
      muscleMass: 66.2,
      createdAt: 1000,
    },
  ];

  const sportByDate: Record<string, DailySportSummary> = {
    '2026-12-06': {
      date: '2026-12-06',
      semanaIso: 49,
      sessionTypes: ['Gym'],
      hasGym: true,
      hasHome: false,
      isRestDay: false,
      steps: 10000,
      sheetBodyWeightKg: 84.2,
      exercises: [],
      totalVolumeKg: 5376,
      totalSets: 8,
    },
    '2026-12-07': {
      date: '2026-12-07',
      semanaIso: 49,
      sessionTypes: ['Descanso'],
      hasGym: false,
      hasHome: false,
      isRestDay: true,
      steps: 8000,
      sheetBodyWeightKg: null,
      exercises: [],
      totalVolumeKg: 0,
      totalSets: 0,
    },
    '2026-12-08': {
      date: '2026-12-08',
      semanaIso: 50,
      sessionTypes: ['Casa'],
      hasGym: false,
      hasHome: true,
      isRestDay: false,
      steps: 12000,
      sheetBodyWeightKg: null,
      exercises: [],
      totalVolumeKg: 30000, // Should cap bonus at +250 kcal
      totalSets: 12,
    },
  };

  const foodByDate: Record<string, DailyFoodSummary> = {
    '2026-12-06': {
      date: '2026-12-06',
      semanaIso: 49,
      calories: 2000,
      protein: 150,
      carbs: 200,
      fats: 50,
      hadAlcohol: true,
      meals: [
        {
          fecha: '2026-12-06',
          semanaIso: 49,
          momento: 'Resumen_Dia',
          descripcionComida: 'Total',
          caloriasKcal: 2000,
          proteinasG: 150,
          carbohidratosG: 200,
          grasasG: 50,
          alcohol: true,
          notas: '',
        },
      ],
    },
  };

  it('prioritizes bioimpedance BMR over settings fallback (default 1857 kcal)', () => {
    expect(getActiveBmrInfo(sampleScaleLogs, 1857)).toEqual({
      bmr: 1890,
      source: 'bioimpedance',
      scaleDate: '2026-12-05',
    });

    expect(getActiveBmrInfo([], undefined)).toEqual({
      bmr: ENERGY_CONFIG.DEFAULT_BMR_KCAL,
      source: 'settings',
      scaleDate: null,
    });
  });

  it('calculates NEAT step calories proportional to body weight', () => {
    // 10000 * (84 * 0.00057) = 478.8 -> 479 kcal
    expect(calculateStepCalories(10000, 84)).toBe(479);
    expect(calculateStepCalories(0, 84)).toBe(0);
  });

  it('calculates strength session calories with base + capped tonnage bonus and ignores Descanso', () => {
    const gym = calculateWorkoutCalories(sportByDate['2026-12-06']);
    expect(gym.base).toBe(ENERGY_CONFIG.GYM_BASE_KCAL);
    expect(gym.volumeBonus).toBe(81); // round(5376 * 0.015)
    expect(gym.total).toBe(261);

    const rest = calculateWorkoutCalories(sportByDate['2026-12-07']);
    expect(rest.total).toBe(0);

    const heavyHome = calculateWorkoutCalories(sportByDate['2026-12-08']);
    expect(heavyHome.base).toBe(ENERGY_CONFIG.HOME_BASE_KCAL);
    expect(heavyHome.volumeBonus).toBe(ENERGY_CONFIG.MAX_VOLUME_BONUS_KCAL);
    expect(heavyHome.total).toBe(360);
  });

  it('computes netBalance as foodCalories - totalBurned (negative = deficit)', () => {
    const records = buildDailyEnergyRecords(
      sportByDate,
      foodByDate,
      sampleScaleLogs,
      ENERGY_CONFIG.DEFAULT_BMR_KCAL
    );

    const dec06 = records[0];
    expect(dec06.bmr).toBe(1890);
    expect(dec06.stepCalories).toBe(480); // 10000 * 84.2 * 0.00057
    expect(dec06.workoutCalories).toBe(261);
    expect(dec06.totalBurned).toBe(2631);
    expect(dec06.netBalance).toBe(-631);
    expect(dec06.isDeficit).toBe(true);
  });

  it('synthesizes a valid single-day record even before any Sheet data exists for that day', () => {
    const emptyDay = buildSingleDayEnergyRecord('2026-12-15', {}, {}, [], 1857);
    expect(emptyDay.bmr).toBe(1857);
    expect(emptyDay.totalBurned).toBe(1857);
    expect(emptyDay.foodCalories).toBe(0);
    expect(emptyDay.hasFoodLog).toBe(false);
    expect(emptyDay.netBalance).toBe(-1857);
  });
});
