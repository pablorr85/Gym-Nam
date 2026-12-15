import {
  buildSheetCsvUrl,
  extractSpreadsheetId,
  groupFoodRowsByDate,
  groupSportRowsByDate,
  normalizeDateString,
  parseFoodCsv,
  parseLocalizedNumber,
  parseScaleCsv,
  parseSportCsv,
} from '@/services/sheetsService';

describe('sheetsService', () => {
  describe('extractSpreadsheetId', () => {
    it('extracts spreadsheet ID from a full Google Sheets URL', () => {
      const url =
        'https://docs.google.com/spreadsheets/d/1AbC_dEf-123456789/edit?gid=0#gid=0';
      expect(extractSpreadsheetId(url)).toBe('1AbC_dEf-123456789');
    });

    it('returns trimmed raw ID when input is not a URL', () => {
      expect(extractSpreadsheetId('  1AbC_dEf-12345  ')).toBe('1AbC_dEf-12345');
    });

    it('returns empty string for blank input', () => {
      expect(extractSpreadsheetId('   ')).toBe('');
    });
  });

  describe('buildSheetCsvUrl', () => {
    it('builds the gviz CSV endpoint for Deporte, Comida, and Bascula tabs', () => {
      expect(buildSheetCsvUrl('SHEET_123', 'Deporte')).toBe(
        'https://docs.google.com/spreadsheets/d/SHEET_123/gviz/tq?tqx=out:csv&sheet=Deporte'
      );
      expect(buildSheetCsvUrl('SHEET_123', 'Comida')).toBe(
        'https://docs.google.com/spreadsheets/d/SHEET_123/gviz/tq?tqx=out:csv&sheet=Comida'
      );
      expect(buildSheetCsvUrl('SHEET_123', 'Bascula')).toBe(
        'https://docs.google.com/spreadsheets/d/SHEET_123/gviz/tq?tqx=out:csv&sheet=Bascula'
      );
    });
  });

  describe('parseLocalizedNumber', () => {
    it('handles Spanish decimal commas, thousands separators, units, and empty values', () => {
      expect(parseLocalizedNumber('84,5')).toBe(84.5);
      expect(parseLocalizedNumber('1.250,75')).toBe(1250.75);
      expect(parseLocalizedNumber('10.500')).toBe(10500);
      expect(parseLocalizedNumber('1.849')).toBe(1849);
      expect(parseLocalizedNumber('0.005')).toBe(0.005);
      expect(parseLocalizedNumber('1,250.5')).toBe(1250.5);
      expect(parseLocalizedNumber(' 10 000 ')).toBe(10000);
      expect(parseLocalizedNumber('83,2 kg')).toBe(83.2);
      expect(parseLocalizedNumber('')).toBeNull();
      expect(parseLocalizedNumber('-')).toBeNull();
      expect(parseLocalizedNumber('N/A')).toBeNull();
    });
  });

  describe('normalizeDateString', () => {
    it('normalizes ISO and European date formats to YYYY-MM-DD', () => {
      expect(normalizeDateString('2026-12-08')).toBe('2026-12-08');
      expect(normalizeDateString('2026/3/5')).toBe('2026-03-05');
      expect(normalizeDateString('08/12/2026')).toBe('2026-12-08');
      expect(normalizeDateString('5-1-2026')).toBe('2026-01-05');
      expect(normalizeDateString('invalid-date')).toBeNull();
      expect(normalizeDateString('')).toBeNull();
    });
  });

  describe('parseSportCsv & groupSportRowsByDate', () => {
    const sportCsv = [
      'Fecha,Semana_ISO,Tipo_Sesion,Grupo_Muscular,Ejercicio,Series,Repeticiones,Peso_kg,Pasos_Diarios,Peso_Corporal_kg,Notas',
      '2026-12-06,49,Gym,Pecho,Press Banca,4,8,"80,5",10000,"84,2",Buena sesión',
      '2026-12-06,49,Gym,Espalda,Remo Barra,4,10,70,10000,,Mismo día',
      '2026-12-07,49,Descanso,,,,,0,8000,,Día de descanso',
      '2026-12-08,50,Casa,Core,Rueda Abdominal,3,15,0,12000,,Casa',
      ',,,,,,,,,,',
    ].join('\n');

    it('parses rows, avoids duplicating daily steps/weight, and computes tonnage excluding Descanso', () => {
      const rows = parseSportCsv(sportCsv);
      expect(rows).toHaveLength(4);

      const grouped = groupSportRowsByDate(rows);
      expect(grouped['2026-12-06'].steps).toBe(10000);
      expect(grouped['2026-12-06'].sheetBodyWeightKg).toBe(84.2);
      expect(grouped['2026-12-06'].totalVolumeKg).toBe(5376); // 4*8*80.5 + 4*10*70
      expect(grouped['2026-12-06'].hasGym).toBe(true);
      expect(grouped['2026-12-07'].isRestDay).toBe(true);
      expect(grouped['2026-12-08'].hasHome).toBe(true);
    });

    it('throws a clear Spanish error when Google returns an HTML login page for private sheets', () => {
      expect(() => parseSportCsv('<!DOCTYPE html><html><body>accounts.google.com</body></html>')).toThrow(
        /público/i
      );
    });
  });

  describe('parseFoodCsv & groupFoodRowsByDate', () => {
    const foodCsv = [
      'Fecha,Semana_ISO,Momento,Descripcion_Comida,Calorias_kcal,Proteinas_g,Carbohidratos_g,Grasas_g,Alcohol,Notas',
      '2026-12-06,49,Desayuno,Avena y huevos,600,40,65,18,No,',
      '2026-12-06,49,Cena,Pollo arroz y cerveza,1400,110,135,32,Sí,Una caña',
      '2026-12-07,49,Resumen_Dia,Día limpio,1800,140,160,55,No,',
    ].join('\n');

    it('sums calories/macros per date and flags alcohol if any meal has Sí', () => {
      const rows = parseFoodCsv(foodCsv);
      const grouped = groupFoodRowsByDate(rows);

      expect(grouped['2026-12-06'].calories).toBe(2000);
      expect(grouped['2026-12-06'].protein).toBe(150);
      expect(grouped['2026-12-06'].carbs).toBe(200);
      expect(grouped['2026-12-06'].fats).toBe(50);
      expect(grouped['2026-12-06'].hadAlcohol).toBe(true);
      expect(grouped['2026-12-07'].hadAlcohol).toBe(false);
    });
  });

  describe('parseScaleCsv', () => {
    const scaleCsv = [
      'Fecha,Peso_kg,BMR_kcal,Grasa_pct,Musculo_Esqueletico_kg,Grasa_Visceral,Agua_pct,Notas',
      '10/12/2026,"84,45",1849,"18,8","44,25",7,"58,6",RENPHO en ayunas',
      '2026-12-03,"85,10",1857,"19,2","44,10",7,"58,1",',
    ].join('\n');

    it('parses bioimpedance metrics with localized decimals and sorts newest-first', () => {
      const logs = parseScaleCsv(scaleCsv);
      expect(logs).toHaveLength(2);
      expect(logs[0]).toMatchObject({
        date: '2026-12-10',
        weight: 84.45,
        bmr: 1849,
        bodyFat: 18.8,
        skeletalMuscleMass: 44.25,
        visceralFat: 7,
        bodyWaterPct: 58.6,
        notes: 'RENPHO en ayunas',
      });
      expect(logs[1].date).toBe('2026-12-03');
    });

    it('returns empty array if Google gviz silently falls back to Deporte or Comida headers', () => {
      const deporteFallbackCsv = [
        'Fecha,Semana_ISO,Tipo_Sesion,Grupo_Muscular,Ejercicio,Series,Repeticiones,Peso_kg,Pasos_Diarios,Peso_Corporal_kg,Notas',
        '2026-12-06,49,Gym,Pecho,Press Banca,4,8,80,10000,84.2,',
      ].join('\n');

      expect(parseScaleCsv(deporteFallbackCsv)).toEqual([]);
    });
  });
});
