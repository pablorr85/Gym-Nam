# Gym y Ñam

Aplicación móvil **Expo / React Native + TypeScript** orientada a seguimiento de composición corporal (báscula de bioimpedancia con OCR IA) y analítica de entrenamiento, pasos, nutrición y balance energético leyendo en modo solo lectura desde **Google Sheets (CSV)** con caché offline.

---

## Arquitectura

```text
src/
├── app/                     # Rutas finas de Expo Router (_layout.tsx + re-exports)
├── screens/                 # Pantallas co-localizadas con sus estilos (*.styles.ts)
│   ├── DashboardScreen/
│   ├── GymScreen/
│   ├── NutritionScreen/
│   ├── ScaleScreen/
│   └── SettingsScreen/
├── components/              # Componentes reutilizables + *.styles.ts + __tests__/
├── hooks/                   # Hooks compartidos (useAnalyticsData, use-color-scheme)
├── services/                # Lógica de dominio pura y testeable
│   ├── sheetsService.ts     # Descarga CSV (gviz), parseo con papaparse y caché AsyncStorage
│   ├── energyCalculator.ts  # Modelo TDEE (BMR + NEAT pasos + fuerza) y balance neto
│   ├── analyticsService.ts  # Filtros (Hoy/Día, Semana, 30d, Año, Todo), 1RM Epley, rachas
│   └── aiService.ts         # OCR de capturas de báscula (Gemini Vision + fallback)
├── store/                   # Zustand + persistencia ligera y respaldo dedicado de bioimpedancia
├── types/                   # Tipos modularizados por dominio (scale, sheets, energy, analytics)
├── theme/                   # ThemeProvider tipado (styled.d.ts), tokens y primitivas
├── config/                  # Acceso centralizado y tipado a variables de entorno (env.ts)
└── test-utils/              # Helpers de testing (renderWithTheme)
```

### Decisiones técnicas destacables
- **Expo Router con rutas finas:** `src/app/` solo declara navegación y delega en `src/screens/`, evitando que los ficheros de estilos o tests se interpreten como rutas.
- **Estilos separados con `styled-components/native`:** cada pantalla y componente separa su presentación en `*.styles.ts` consumiendo un `DefaultTheme` tipado (`src/theme/styled.d.ts`) y props transitorias (`$`) para no filtrar props de estilo a vistas nativas.
  > *Nota de rendimiento en React Native:* en React Native no existe CSS/DOM real; `styled-components/native` traduce reglas a objetos de estilo de RN en runtime (`css-to-react-native`). Para listas masivas virtualizadas (`FlatList`/`FlashList`), conviene preferir `StyleSheet.create` o soluciones zero-runtime.
- **Persistencia resiliente en Android:** `scaleLogs` (bioimpedancia) se guarda en `gymnam-storage` **sin** duplicar las filas masivas de Google Sheets (que viven en `@gymnam/sheets_cache_v1`) y mantiene un respaldo dedicado en `@gymnam/scale_logs_v1` para prevenir pérdidas por límites de `CursorWindow` en `AsyncStorage`.
- **Lógica de dominio pura:** `sheetsService`, `energyCalculator` y `analyticsService` no dependen de componentes React, lo que permite tests rápidos y deterministas.

---

## Modelo de Gasto Energético (TDEE)

Constantes configurables en [`src/services/energyCalculator.ts`](src/services/energyCalculator.ts):

- **BMR:** último registro válido de la báscula de bioimpedancia o valor configurado en Ajustes (por defecto `1857 kcal`).
- **NEAT (Pasos):** `Pasos_Diarios * (peso_kg * 0.00057)` (~48 kcal cada 1.000 pasos a 84 kg).
- **Fuerza (`Gym` / `Casa`, ignorando `Descanso`):** base (`180 kcal` Gym / `110 kcal` Casa) + `min(tonelaje * 0.015, 250)`.
- **Balance Neto:** `Calorias_Ingeridas - (BMR + kcal_pasos + kcal_entreno)` (negativo = déficit, positivo = superávit).

---

## Configuración local

1. Instala dependencias:
   ```bash
   npm install
   ```
2. Crea tu archivo `.env` a partir de la plantilla (ignorado por Git):
   ```bash
   cp .env.example .env
   ```
3. Arranca el servidor de desarrollo:
   ```bash
   npx expo start
   ```

---

## Scripts de calidad y testing

```bash
npm run typecheck      # Comprobación estricta de TypeScript (tsc --noEmit)
npm run lint           # ESLint con eslint-config-expo
npm test               # Suite de tests (jest-expo + React Native Testing Library)
npm run test:coverage  # Cobertura de tests
npm run check          # Quality gate completo: typecheck + lint + test
```

---

## Build instalable Android (EAS)

```bash
npx eas-cli@latest login
npx eas-cli@latest build --platform android --profile preview
```
