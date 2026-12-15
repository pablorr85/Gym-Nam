import { ScaleLog } from './scale.types';

export type SportSessionType = 'Gym' | 'Casa' | 'Descanso';

export interface SportRow {
  fecha: string; // YYYY-MM-DD
  semanaIso: number;
  tipoSesion: SportSessionType;
  grupoMuscular: string;
  ejercicio: string;
  series: number;
  repeticiones: number;
  pesoKg: number;
  pasosDiarios: number | null;
  pesoCorporalKg: number | null;
  notas: string;
}

export type MealMoment = 'Desayuno' | 'Almuerzo' | 'Cena' | 'Snack' | 'Resumen_Dia';

export interface FoodRow {
  fecha: string; // YYYY-MM-DD
  semanaIso: number;
  momento: MealMoment;
  descripcionComida: string;
  caloriasKcal: number;
  proteinasG: number;
  carbohidratosG: number;
  grasasG: number;
  alcohol: boolean;
  notas: string;
}

export interface SheetsCachePayload {
  spreadsheetId: string;
  sportRows: SportRow[];
  foodRows: FoodRow[];
  scaleLogs: ScaleLog[];
  lastSyncedAt: string; // ISO timestamp
}

export interface DailySportSummary {
  date: string; // YYYY-MM-DD
  semanaIso: number;
  sessionTypes: SportSessionType[];
  hasGym: boolean;
  hasHome: boolean;
  isRestDay: boolean;
  steps: number;
  sheetBodyWeightKg: number | null;
  exercises: SportRow[];
  totalVolumeKg: number;
  totalSets: number;
}

export interface DailyFoodSummary {
  date: string; // YYYY-MM-DD
  semanaIso: number;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  hadAlcohol: boolean;
  meals: FoodRow[];
}
