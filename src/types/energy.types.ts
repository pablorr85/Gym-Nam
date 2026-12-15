export interface DailyEnergyRecord {
  date: string; // YYYY-MM-DD
  bmr: number;
  bmrSource: 'bioimpedance' | 'settings';
  referenceWeightKg: number;
  weightSource: 'bioimpedance' | 'sheet' | 'fallback';
  steps: number;
  stepCalories: number;
  workoutCalories: number;
  workoutBaseCalories: number;
  workoutVolumeBonusCalories: number;
  workoutVolumeKg: number;
  totalBurned: number; // BMR + stepCalories + workoutCalories
  foodCalories: number;
  foodProtein: number;
  foodCarbs: number;
  foodFats: number;
  hasFoodLog: boolean;
  hadAlcohol: boolean;
  isTrainingDay: boolean;
  hasGym: boolean;
  hasHome: boolean;
  /**
   * Net caloric balance: ingested calories minus estimated total expenditure.
   * Negative = caloric deficit, Positive = caloric surplus.
   */
  netBalance: number;
  isDeficit: boolean;
}

export interface PeriodEnergyStats {
  daysTotal: number;
  daysWithFood: number;
  daysWithSteps: number;
  avgBmr: number;
  avgStepCalories: number;
  avgWorkoutCalories: number;
  avgTotalBurned: number;
  avgFoodCalories: number;
  avgNetBalance: number; // Negative = deficit, Positive = surplus
  accumulatedNetBalance: number;
  avgProtein: number;
  avgCarbs: number;
  avgFats: number;
  proteinPctKcal: number;
  carbsPctKcal: number;
  fatsPctKcal: number;
}
