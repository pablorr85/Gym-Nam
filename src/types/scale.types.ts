export interface ScaleLog {
  id: string;
  date: string; // YYYY-MM-DD
  weight: number; // kg
  bmr: number; // kcal
  bodyFat?: number; // %
  skeletalMuscleMass?: number; // kg (trained skeletal muscle)
  muscleMass?: number; // kg (total muscle mass, optional)
  visceralFat?: number; // visceral fat index (e.g. 1-20)
  bodyWaterPct?: number; // % body water (hydration context for BIA)
  notes?: string;
  createdAt: number;
}

export interface WeightTrend {
  currentWeight: number | null;
  previousWeight: number | null;
  difference: number | null;
  latestDate: string | null;
}
