export type TimeFilter = 'day' | 'week' | 'month30' | 'year' | 'all';

export interface CombinedBodyPoint {
  date: string;
  weightKg: number;
  source: 'bioimpedance' | 'sheet';
  bodyFat?: number;
  skeletalMuscleMass?: number;
  muscleMass?: number;
  visceralFat?: number;
  bodyWaterPct?: number;
  bmr?: number;
}

export interface AlcoholStats {
  currentStreakDays: number;
  bestStreakDays: number;
  weeklyFreePct: number;
  weeklyAlcoholDays: number;
  weeklyTrackedDays: number;
  monthlyFreePct: number;
  monthlyAlcoholDays: number;
  monthlyTrackedDays: number;
  periodFreePct: number;
  periodAlcoholDays: number;
}

export interface MuscleVolumeStat {
  muscleGroup: string;
  totalVolumeKg: number;
  totalSets: number;
  sessionsCount: number;
  sharePct: number;
}

export interface ExerciseProgressPoint {
  date: string;
  maxWeightKg: number;
  bestSetReps: number;
  estimated1RM: number;
  volumeKg: number;
}

export interface ExerciseProgressStat {
  exercise: string;
  muscleGroup: string;
  sessionsCount: number;
  latestWeightKg: number;
  bestWeightKg: number;
  latest1RM: number;
  best1RM: number;
  delta1RM: number | null;
  history: ExerciseProgressPoint[];
}

export interface TrainingVsRestComparison {
  trainingDaysCount: number;
  trainingAvgCalories: number;
  trainingAvgBurned: number;
  trainingAvgBalance: number;
  trainingAvgProtein: number;
  restDaysCount: number;
  restAvgCalories: number;
  restAvgBurned: number;
  restAvgBalance: number;
  restAvgProtein: number;
}
