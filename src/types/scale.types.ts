export interface ScaleLog {
  id: string;
  date: string; // YYYY-MM-DD
  weight: number; // kg
  bmr: number; // kcal
  bodyFat?: number; // %
  muscleMass?: number; // kg
  photoUri?: string;
  notes?: string;
  createdAt: number;
}

export interface WeightTrend {
  currentWeight: number | null;
  previousWeight: number | null;
  difference: number | null;
  latestDate: string | null;
}
