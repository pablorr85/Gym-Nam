import AsyncStorage from '@react-native-async-storage/async-storage';
import Papa from 'papaparse';
import {
  DailyFoodSummary,
  DailySportSummary,
  FoodRow,
  MealMoment,
  ScaleLog,
  SheetsCachePayload,
  SportRow,
  SportSessionType,
} from '@/types';

const STORAGE_KEY_SPREADSHEET_ID = '@gymnam/spreadsheet_id';
const STORAGE_KEY_SHEETS_CACHE = '@gymnam/sheets_cache_v1';

export type SheetTabName = 'Deporte' | 'Comida' | 'Bascula' | 'Báscula';

export const buildSheetCsvUrl = (sheetId: string, sheetName: SheetTabName): string => {
  const cleanId = encodeURIComponent(sheetId.trim());
  const cleanSheet = encodeURIComponent(sheetName);
  return `https://docs.google.com/spreadsheets/d/${cleanId}/gviz/tq?tqx=out:csv&sheet=${cleanSheet}`;
};

/**
 * Extracts a Google Spreadsheet ID whether the user pastes the raw ID
 * or the full Google Sheets URL.
 */
export const extractSpreadsheetId = (input: string): string => {
  const trimmed = input.trim();
  if (!trimmed) return '';
  const urlMatch = trimmed.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  if (urlMatch && urlMatch[1]) {
    return urlMatch[1];
  }
  return trimmed;
};

/**
 * Strips accents and normalizes strings for resilient column/enum matching.
 */
const stripAccents = (value: string): string =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();

/**
 * Parses numbers cleanly, handling whitespace, Spanish decimal commas ("84,5"),
 * thousands separators ("1.250,5" or "1,250.5"), and standard decimals ("84.5").
 */
export const parseLocalizedNumber = (value: unknown): number | null => {
  if (value === null || value === undefined) return null;
  if (typeof value === 'number') return Number.isFinite(value) ? value : null;

  let str = String(value)
    .replace(/\u00A0/g, '')
    .trim();

  if (!str || str === '-' || str.toLowerCase() === 'n/a' || str.toLowerCase() === 'null') {
    return null;
  }

  // Remove internal spaces (e.g. "10 000")
  str = str.replace(/\s+/g, '');

  // Strip common unit suffixes if present (kg, kcal, g, %)
  str = str.replace(/(kcal|kg|g|%)$/i, '');

  // Case 1: Spanish/EU format with thousands dot and decimal comma (e.g. 1.250,5)
  if (/^-?\d{1,3}(\.\d{3})+,\d+$/.test(str)) {
    str = str.replace(/\./g, '').replace(',', '.');
  }
  // Case 2: US format with thousands comma and decimal dot (e.g. 1,250.5)
  else if (/^-?\d{1,3}(,\d{3})+\.\d+$/.test(str)) {
    str = str.replace(/,/g, '');
  }
  // Case 3: Spanish/EU thousands dot without decimals (e.g. 10.500 or 1.849; excludes 0.005)
  else if (/^-?[1-9]\d{0,2}(\.\d{3})+$/.test(str)) {
    str = str.replace(/\./g, '');
  }
  // Case 4: US thousands comma without decimals (e.g. 10,500) -> careful: 84,5 has 1 decimal digit
  else if (/^-?[1-9]\d{0,2}(,\d{3})+$/.test(str)) {
    str = str.replace(/,/g, '');
  }
  // Case 5: Decimal comma (e.g. 84,5 or 1857,25)
  else if (str.includes(',') && !str.includes('.')) {
    str = str.replace(',', '.');
  }

  const parsed = Number(str);
  return Number.isFinite(parsed) ? parsed : null;
};

/**
 * Normalizes date strings to YYYY-MM-DD.
 * Supports YYYY-MM-DD, YYYY/MM/DD, DD/MM/YYYY, and DD-MM-YYYY.
 */
export const normalizeDateString = (value: unknown): string | null => {
  if (value === null || value === undefined) return null;
  const raw = String(value).trim();
  if (!raw) return null;

  // Strip time portion if present (e.g. "2026-03-05 12:00:00" or ISO)
  const datePart = raw.split(/[T\s]/)[0];

  let year: number;
  let month: number;
  let day: number;

  const isoMatch = datePart.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$/);
  const euMatch = datePart.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})$/);

  if (isoMatch) {
    year = Number(isoMatch[1]);
    month = Number(isoMatch[2]);
    day = Number(isoMatch[3]);
  } else if (euMatch) {
    day = Number(euMatch[1]);
    month = Number(euMatch[2]);
    year = Number(euMatch[3]);
  } else {
    return null;
  }

  if (month < 1 || month > 12 || day < 1 || day > 31 || year < 2000 || year > 2100) {
    return null;
  }

  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
};

const normalizeSessionType = (raw: string): SportSessionType => {
  const clean = stripAccents(raw).toLowerCase();
  if (clean === 'gym' || clean === 'gimnasio') return 'Gym';
  if (clean === 'casa' || clean === 'home') return 'Casa';
  return 'Descanso';
};

const normalizeMealMoment = (raw: string): MealMoment => {
  const clean = stripAccents(raw).toLowerCase().replace(/\s+/g, '_');
  if (clean === 'desayuno') return 'Desayuno';
  if (clean === 'almuerzo' || clean === 'comida') return 'Almuerzo';
  if (clean === 'cena') return 'Cena';
  if (clean === 'snack' || clean === 'merienda') return 'Snack';
  return 'Resumen_Dia';
};

const parseAlcoholFlag = (raw: unknown): boolean => {
  if (typeof raw === 'boolean') return raw;
  const clean = stripAccents(String(raw ?? '')).toLowerCase();
  return clean === 'si' || clean === 'yes' || clean === 'true' || clean === '1';
};

/**
 * Looks up a column value case-insensitively and accent-insensitively.
 */
const getCell = (row: Record<string, string>, candidates: string[]): string => {
  for (const key of candidates) {
    if (key in row && row[key] !== undefined) {
      return row[key];
    }
  }
  const normalizedMap = new Map<string, string>();
  for (const [k, v] of Object.entries(row)) {
    normalizedMap.set(stripAccents(k).toLowerCase().replace(/\s+/g, '_'), v);
  }
  for (const key of candidates) {
    const found = normalizedMap.get(stripAccents(key).toLowerCase().replace(/\s+/g, '_'));
    if (found !== undefined) {
      return found;
    }
  }
  return '';
};

const assertValidCsvResponse = (csvText: string, sheetName: string) => {
  const trimmed = csvText.trim();
  if (
    trimmed.startsWith('<!DOCTYPE html') ||
    trimmed.startsWith('<html') ||
    trimmed.includes('accounts.google.com')
  ) {
    throw new Error(
      `No se pudo leer la pestaña "${sheetName}". Comprueba que el Google Sheet sea público ("Cualquier persona con el enlace puede ver") y que el ID sea correcto.`
    );
  }
};

export const parseSportCsv = (csvText: string): SportRow[] => {
  assertValidCsvResponse(csvText, 'Deporte');

  const parsed = Papa.parse<Record<string, string>>(csvText, {
    header: true,
    skipEmptyLines: 'greedy',
    transformHeader: (header) => header.replace(/^\uFEFF/, '').trim(),
    transform: (value) => value.trim(),
  });

  const rows: SportRow[] = [];

  for (const raw of parsed.data) {
    const fecha = normalizeDateString(getCell(raw, ['Fecha']));
    if (!fecha) continue;

    const semanaIso = parseLocalizedNumber(getCell(raw, ['Semana_ISO', 'Semana'])) ?? 0;
    const tipoSesion = normalizeSessionType(getCell(raw, ['Tipo_Sesion', 'Tipo_Sesión']));
    const grupoMuscular = getCell(raw, ['Grupo_Muscular']).trim();
    const ejercicio = getCell(raw, ['Ejercicio']).trim();
    const series = Math.max(0, parseLocalizedNumber(getCell(raw, ['Series'])) ?? 0);
    const repeticiones = Math.max(0, parseLocalizedNumber(getCell(raw, ['Repeticiones'])) ?? 0);
    const pesoKg = Math.max(0, parseLocalizedNumber(getCell(raw, ['Peso_kg', 'Peso'])) ?? 0);
    const pasosRaw = parseLocalizedNumber(getCell(raw, ['Pasos_Diarios', 'Pasos']));
    const pesoCorporalRaw = parseLocalizedNumber(
      getCell(raw, ['Peso_Corporal_kg', 'Peso_Corporal'])
    );
    const notas = getCell(raw, ['Notas']).trim();

    rows.push({
      fecha,
      semanaIso: Math.round(semanaIso),
      tipoSesion,
      grupoMuscular,
      ejercicio,
      series,
      repeticiones,
      pesoKg,
      pasosDiarios: pasosRaw !== null && pasosRaw >= 0 ? Math.round(pasosRaw) : null,
      pesoCorporalKg:
        pesoCorporalRaw !== null && pesoCorporalRaw > 0
          ? Number(pesoCorporalRaw.toFixed(2))
          : null,
      notas,
    });
  }

  return rows;
};

export const parseFoodCsv = (csvText: string): FoodRow[] => {
  assertValidCsvResponse(csvText, 'Comida');

  const parsed = Papa.parse<Record<string, string>>(csvText, {
    header: true,
    skipEmptyLines: 'greedy',
    transformHeader: (header) => header.replace(/^\uFEFF/, '').trim(),
    transform: (value) => value.trim(),
  });

  const rows: FoodRow[] = [];

  for (const raw of parsed.data) {
    const fecha = normalizeDateString(getCell(raw, ['Fecha']));
    if (!fecha) continue;

    const semanaIso = parseLocalizedNumber(getCell(raw, ['Semana_ISO', 'Semana'])) ?? 0;
    const momento = normalizeMealMoment(getCell(raw, ['Momento']));
    const descripcionComida = getCell(raw, ['Descripcion_Comida', 'Descripción_Comida']).trim();
    const caloriasKcal = Math.max(
      0,
      parseLocalizedNumber(getCell(raw, ['Calorias_kcal', 'Calorías_kcal', 'Calorias'])) ?? 0
    );
    const proteinasG = Math.max(
      0,
      parseLocalizedNumber(getCell(raw, ['Proteinas_g', 'Proteínas_g', 'Proteinas'])) ?? 0
    );
    const carbohidratosG = Math.max(
      0,
      parseLocalizedNumber(getCell(raw, ['Carbohidratos_g', 'Carbohidratos'])) ?? 0
    );
    const grasasG = Math.max(0, parseLocalizedNumber(getCell(raw, ['Grasas_g', 'Grasas'])) ?? 0);
    const alcohol = parseAlcoholFlag(getCell(raw, ['Alcohol']));
    const notas = getCell(raw, ['Notas']).trim();

    // Skip rows that have a date but zero content across all nutritional fields
    const hasContent =
      caloriasKcal > 0 ||
      proteinasG > 0 ||
      carbohidratosG > 0 ||
      grasasG > 0 ||
      alcohol ||
      descripcionComida.length > 0;
    if (!hasContent) continue;

    rows.push({
      fecha,
      semanaIso: Math.round(semanaIso),
      momento,
      descripcionComida,
      caloriasKcal,
      proteinasG,
      carbohidratosG,
      grasasG,
      alcohol,
      notas,
    });
  }

  return rows;
};

/**
 * Parses the optional `Bascula` tab CSV into normalized ScaleLog entries.
 *
 * Google's gviz endpoint silently falls back to the first tab when a requested
 * sheet name does not exist. We guard against this by checking that the headers
 * do NOT belong to `Deporte` or `Comida` and include at least one scale-specific column.
 */
export const parseScaleCsv = (csvText: string): ScaleLog[] => {
  assertValidCsvResponse(csvText, 'Bascula');

  const parsed = Papa.parse<Record<string, string>>(csvText, {
    header: true,
    skipEmptyLines: 'greedy',
    transformHeader: (header) => header.replace(/^\uFEFF/, '').trim(),
    transform: (value) => value.trim(),
  });

  const normalizedHeaders = new Set(
    (parsed.meta.fields ?? []).map((h) => stripAccents(h).toLowerCase().replace(/\s+/g, '_'))
  );

  // Guard against Google gviz falling back to Deporte or Comida when Bascula tab is missing
  const looksLikeDeporteOrComida =
    normalizedHeaders.has('tipo_sesion') ||
    normalizedHeaders.has('ejercicio') ||
    normalizedHeaders.has('momento') ||
    normalizedHeaders.has('calorias_kcal');

  const hasScaleHeader =
    normalizedHeaders.has('bmr_kcal') ||
    normalizedHeaders.has('bmr') ||
    normalizedHeaders.has('grasa_pct') ||
    normalizedHeaders.has('grasa_corporal_pct') ||
    normalizedHeaders.has('porcentaje_grasa') ||
    normalizedHeaders.has('musculo_esqueletico_kg') ||
    normalizedHeaders.has('grasa_visceral') ||
    normalizedHeaders.has('agua_pct') ||
    normalizedHeaders.has('peso_kg');

  if (looksLikeDeporteOrComida || !hasScaleHeader) {
    return [];
  }

  const byDate = new Map<string, ScaleLog>();

  parsed.data.forEach((raw, idx) => {
    const date = normalizeDateString(getCell(raw, ['Fecha']));
    if (!date) return;

    const weight = parseLocalizedNumber(getCell(raw, ['Peso_kg', 'Peso', 'Peso_Corporal_kg']));
    if (weight === null || weight <= 0) return;

    const bmrRaw = parseLocalizedNumber(
      getCell(raw, ['BMR_kcal', 'BMR', 'TMB_kcal', 'Metabolismo_Basal'])
    );
    const bodyFatRaw = parseLocalizedNumber(
      getCell(raw, ['Grasa_pct', 'Grasa_Corporal_pct', 'Porcentaje_Grasa', 'Grasa_%'])
    );
    const skeletalRaw = parseLocalizedNumber(
      getCell(raw, [
        'Musculo_Esqueletico_kg',
        'Masa_Muscular_Esqueletica_kg',
        'Musculo_Esqueletico',
      ])
    );
    const muscleRaw = parseLocalizedNumber(
      getCell(raw, ['Masa_Muscular_kg', 'Musculo_kg', 'Masa_Muscular'])
    );
    const visceralRaw = parseLocalizedNumber(
      getCell(raw, ['Grasa_Visceral', 'Visceral'])
    );
    const waterRaw = parseLocalizedNumber(
      getCell(raw, ['Agua_pct', 'Agua_Corporal_pct', 'Porcentaje_Agua', 'Agua_%'])
    );
    const notes = getCell(raw, ['Notas']).trim();

    byDate.set(date, {
      id: `sheet_scale_${date}`,
      date,
      weight: Number(weight.toFixed(2)),
      bmr: bmrRaw !== null && bmrRaw > 0 ? Math.round(bmrRaw) : 0,
      bodyFat: bodyFatRaw !== null && bodyFatRaw > 0 ? Number(bodyFatRaw.toFixed(1)) : undefined,
      skeletalMuscleMass:
        skeletalRaw !== null && skeletalRaw > 0 ? Number(skeletalRaw.toFixed(2)) : undefined,
      muscleMass:
        muscleRaw !== null && muscleRaw > 0 ? Number(muscleRaw.toFixed(2)) : undefined,
      visceralFat:
        visceralRaw !== null && visceralRaw > 0 ? Number(visceralRaw.toFixed(1)) : undefined,
      bodyWaterPct:
        waterRaw !== null && waterRaw > 0 ? Number(waterRaw.toFixed(1)) : undefined,
      notes: notes || undefined,
      createdAt: idx + 1,
    });
  });

  return Array.from(byDate.values()).sort((a, b) => b.date.localeCompare(a.date));
};

/**
 * Groups Deporte rows by Fecha.
 * - Pasos_Diarios: max non-null value for the day (never summed/duplicated).
 * - Peso_Corporal_kg: max non-null positive value for the day.
 * - Exercises & volume: ignores rows with Tipo_Sesion === "Descanso".
 */
export const groupSportRowsByDate = (rows: SportRow[]): Record<string, DailySportSummary> => {
  const byDate: Record<string, SportRow[]> = {};

  for (const row of rows) {
    if (!byDate[row.fecha]) {
      byDate[row.fecha] = [];
    }
    byDate[row.fecha].push(row);
  }

  const grouped: Record<string, DailySportSummary> = {};

  for (const [date, dayRows] of Object.entries(byDate)) {
    let maxSteps = 0;
    let maxBodyWeight: number | null = null;
    let semanaIso = 0;
    let hasGym = false;
    let hasHome = false;
    let totalVolumeKg = 0;
    let totalSets = 0;
    const sessionTypeSet = new Set<SportSessionType>();
    const exercises: SportRow[] = [];

    for (const r of dayRows) {
      if (r.semanaIso > 0) semanaIso = r.semanaIso;

      if (r.pasosDiarios !== null && r.pasosDiarios > maxSteps) {
        maxSteps = r.pasosDiarios;
      }

      if (r.pesoCorporalKg !== null && r.pesoCorporalKg > 0) {
        if (maxBodyWeight === null || r.pesoCorporalKg > maxBodyWeight) {
          maxBodyWeight = r.pesoCorporalKg;
        }
      }

      sessionTypeSet.add(r.tipoSesion);

      if (r.tipoSesion === 'Gym') hasGym = true;
      if (r.tipoSesion === 'Casa') hasHome = true;

      if (r.tipoSesion !== 'Descanso') {
        if (r.ejercicio) {
          exercises.push(r);
        }
        totalSets += r.series;
        totalVolumeKg += r.series * r.repeticiones * r.pesoKg;
      }
    }

    grouped[date] = {
      date,
      semanaIso,
      sessionTypes: Array.from(sessionTypeSet),
      hasGym,
      hasHome,
      isRestDay: !hasGym && !hasHome,
      steps: maxSteps,
      sheetBodyWeightKg: maxBodyWeight,
      exercises,
      totalVolumeKg: Math.round(totalVolumeKg),
      totalSets,
    };
  }

  return grouped;
};

/**
 * Groups Comida rows by Fecha.
 * - Sums Calorias_kcal, Proteinas_g, Carbohidratos_g, Grasas_g.
 * - Marks hadAlcohol = true if at least one row for that date has Alcohol === "Sí".
 */
export const groupFoodRowsByDate = (rows: FoodRow[]): Record<string, DailyFoodSummary> => {
  const grouped: Record<string, DailyFoodSummary> = {};

  for (const row of rows) {
    if (!grouped[row.fecha]) {
      grouped[row.fecha] = {
        date: row.fecha,
        semanaIso: row.semanaIso,
        calories: 0,
        protein: 0,
        carbs: 0,
        fats: 0,
        hadAlcohol: false,
        meals: [],
      };
    }

    const bucket = grouped[row.fecha];
    if (row.semanaIso > 0) bucket.semanaIso = row.semanaIso;
    bucket.calories += row.caloriasKcal;
    bucket.protein += row.proteinasG;
    bucket.carbs += row.carbohidratosG;
    bucket.fats += row.grasasG;
    if (row.alcohol) bucket.hadAlcohol = true;
    bucket.meals.push(row);
  }

  // Round accumulated totals nicely
  for (const bucket of Object.values(grouped)) {
    bucket.calories = Math.round(bucket.calories);
    bucket.protein = Number(bucket.protein.toFixed(1));
    bucket.carbs = Number(bucket.carbs.toFixed(1));
    bucket.fats = Number(bucket.fats.toFixed(1));
  }

  return grouped;
};

// ============================================================================
// AsyncStorage Persistence & Remote Sync
// ============================================================================

export const saveSpreadsheetId = async (rawInput: string): Promise<string> => {
  const id = extractSpreadsheetId(rawInput);
  await AsyncStorage.setItem(STORAGE_KEY_SPREADSHEET_ID, id);
  return id;
};

export const loadSpreadsheetId = async (): Promise<string> => {
  const stored = await AsyncStorage.getItem(STORAGE_KEY_SPREADSHEET_ID);
  return stored || '';
};

export const saveCachedSheets = async (payload: SheetsCachePayload): Promise<void> => {
  await AsyncStorage.setItem(STORAGE_KEY_SHEETS_CACHE, JSON.stringify(payload));
};

export const loadCachedSheets = async (): Promise<SheetsCachePayload | null> => {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY_SHEETS_CACHE);
    if (!raw) return null;
    return JSON.parse(raw) as SheetsCachePayload;
  } catch {
    return null;
  }
};

export const clearCachedSheets = async (): Promise<void> => {
  await AsyncStorage.removeItem(STORAGE_KEY_SHEETS_CACHE);
};

export const fetchAndSyncSheets = async (rawSpreadsheetId: string): Promise<SheetsCachePayload> => {
  const sheetId = extractSpreadsheetId(rawSpreadsheetId);
  if (!sheetId) {
    throw new Error('Introduce un SPREADSHEET_ID válido en Ajustes antes de sincronizar.');
  }

  const deporteUrl = buildSheetCsvUrl(sheetId, 'Deporte');
  const comidaUrl = buildSheetCsvUrl(sheetId, 'Comida');
  const basculaUrl = buildSheetCsvUrl(sheetId, 'Bascula');

  let deporteRes: Response;
  let comidaRes: Response;
  let basculaRes: Response | null = null;

  try {
    [deporteRes, comidaRes, basculaRes] = await Promise.all([
      fetch(deporteUrl, { headers: { 'Cache-Control': 'no-cache' } }),
      fetch(comidaUrl, { headers: { 'Cache-Control': 'no-cache' } }),
      fetch(basculaUrl, { headers: { 'Cache-Control': 'no-cache' } }).catch(() => null),
    ]);
  } catch {
    throw new Error(
      'Sin conexión o error de red al conectar con Google Sheets. Se muestran los últimos datos guardados.'
    );
  }

  if (!deporteRes.ok) {
    throw new Error(
      `Error HTTP ${deporteRes.status} al descargar la pestaña "Deporte". Verifica el ID y los permisos públicos del Sheet.`
    );
  }
  if (!comidaRes.ok) {
    throw new Error(
      `Error HTTP ${comidaRes.status} al descargar la pestaña "Comida". Verifica el ID y los permisos públicos del Sheet.`
    );
  }

  const [deporteCsv, comidaCsv, basculaCsv] = await Promise.all([
    deporteRes.text(),
    comidaRes.text(),
    basculaRes && basculaRes.ok ? basculaRes.text() : Promise.resolve(''),
  ]);

  const sportRows = parseSportCsv(deporteCsv);
  const foodRows = parseFoodCsv(comidaCsv);
  let scaleLogs = basculaCsv ? parseScaleCsv(basculaCsv) : [];

  // Fallback: if "Bascula" returned no scale headers, try accented tab name "Báscula"
  if (scaleLogs.length === 0) {
    try {
      const accentedUrl = buildSheetCsvUrl(sheetId, 'Báscula');
      const accentedRes = await fetch(accentedUrl, { headers: { 'Cache-Control': 'no-cache' } });
      if (accentedRes.ok) {
        const accentedCsv = await accentedRes.text();
        scaleLogs = parseScaleCsv(accentedCsv);
      }
    } catch {
      // Optional tab — keep empty array gracefully
    }
  }

  const payload: SheetsCachePayload = {
    spreadsheetId: sheetId,
    sportRows,
    foodRows,
    scaleLogs,
    lastSyncedAt: new Date().toISOString(),
  };

  await saveSpreadsheetId(sheetId);
  await saveCachedSheets(payload);

  return payload;
};
