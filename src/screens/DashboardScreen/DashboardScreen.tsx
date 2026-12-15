import React, { useMemo, useState } from 'react';
import { RefreshControl, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/theme';
import { TimeFilter } from '@/types';
import { useAnalyticsData } from '@/hooks/useAnalyticsData';
import {
  buildCombinedBodySeries,
  computeAlcoholStats,
  getTodayDateString,
  TIME_FILTER_LABELS,
} from '@/services/analyticsService';
import {
  CalorieBalanceCard,
  MacroBar,
  PeriodFilter,
  StatCard,
  SyncStatusBanner,
} from '@/components';
import {
  Bold,
  Card,
  CardHeader,
  CardHeaderLeft,
  CardSubtitle,
  CardTitle,
  EmptyInlineText,
  HeaderTextWrap,
  IconBox,
  MiniTag,
  MiniTagText,
  ProgressFill,
  ProgressTrack,
  ScreenScroll,
  SectionMiniTitle,
  StatsRow,
} from '@/theme/primitives';
import {
  AlcoholBarGroup,
  AlcoholBarHeader,
  AlcoholBarHint,
  AlcoholBarLabel,
  AlcoholBarValue,
  AlcoholHeroRow,
  AlcoholPctsCol,
  AlcoholStreakBox,
  AlcoholStreakLabel,
  AlcoholStreakSub,
  AlcoholStreakUnit,
  AlcoholStreakValue,
  BioChip,
  BioChipLabel,
  BioChipsRow,
  BioChipValue,
  DailyBadges,
  DailyBalance,
  DailyDate,
  DailyLeft,
  DailyRight,
  DailyRow,
  DailySub,
  DayDetailBlock,
  DayExerciseLine,
  DayMealDesc,
  DayMealInfo,
  DayMealKcal,
  DayMealMoment,
  DayMealRow,
  DaySubBlock,
  DaySubHeading,
  DeltaPill,
  DeltaPillText,
  DotSmall,
  LegendInline,
  LegendInlineItem,
  LegendInlineText,
  MiniBarCol,
  MiniBarDate,
  MiniBarFill,
  MiniBarTopLabel,
  MiniBarTrack,
  MiniChartContainer,
  StatsGrid,
  WeightHeroMeta,
  WeightHeroRow,
  WeightHeroValue,
} from './DashboardScreen.styles';

const formatShortDate = (dateStr: string): string => {
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  return `${parts[2]}/${parts[1]}`;
};

export function DashboardScreen() {
  const today = getTodayDateString();
  const [filter, setFilter] = useState<TimeFilter>('day');
  const [selectedDate, setSelectedDate] = useState<string>(today);

  const {
    scaleLogs,
    isSyncing,
    isDayMode,
    sportByDate,
    foodByDate,
    allEnergyRecords,
    singleDayRecord,
    filteredRecords,
    periodStats,
    stepsStats,
    activeBmr,
    refresh,
  } = useAnalyticsData(filter, selectedDate);

  // In single-day mode show the full weight history (last 10 points) so historical scale logs stay visible
  const bodySeries = useMemo(
    () => buildCombinedBodySeries(scaleLogs, sportByDate, isDayMode ? 'all' : filter),
    [scaleLogs, sportByDate, isDayMode, filter]
  );

  const alcoholStats = useMemo(
    () => computeAlcoholStats(allEnergyRecords, filteredRecords),
    [allEnergyRecords, filteredRecords]
  );

  const latestBodyPoint = bodySeries.length > 0 ? bodySeries[bodySeries.length - 1] : null;
  const firstBodyPoint = bodySeries.length > 1 ? bodySeries[0] : null;
  const weightDelta =
    latestBodyPoint && firstBodyPoint
      ? Number((latestBodyPoint.weightKg - firstBodyPoint.weightKg).toFixed(1))
      : null;

  const latestBioLog = useMemo(() => {
    const sorted = [...scaleLogs].sort((a, b) => b.date.localeCompare(a.date));
    return sorted[0] ?? null;
  }, [scaleLogs]);

  const chartBodyPoints = bodySeries.slice(-10);
  const minWeight =
    chartBodyPoints.length > 0 ? Math.min(...chartBodyPoints.map((p) => p.weightKg)) : 0;
  const maxWeight =
    chartBodyPoints.length > 0 ? Math.max(...chartBodyPoints.map((p) => p.weightKg)) : 0;
  const weightRange = Math.max(0.5, maxWeight - minWeight);

  const recentDailyRecords = [...filteredRecords].reverse().slice(0, 7);
  const selectedDayFood = foodByDate[selectedDate];
  const selectedDaySport = sportByDate[selectedDate];

  const dayWorkoutSubtitle = singleDayRecord
    ? singleDayRecord.hasGym && singleDayRecord.hasHome
      ? 'Gym + Casa'
      : singleDayRecord.hasGym
      ? `Gym · ${singleDayRecord.workoutVolumeKg.toLocaleString('es-ES')} kg`
      : singleDayRecord.hasHome
      ? `Casa · ${singleDayRecord.workoutVolumeKg.toLocaleString('es-ES')} kg`
      : 'Día de descanso'
    : 'Media diaria del periodo';

  return (
    <ScreenScroll
      refreshControl={
        <RefreshControl
          refreshing={isSyncing}
          onRefresh={refresh}
          tintColor={Colors.primary}
          colors={[Colors.primary]}
        />
      }>
      <SyncStatusBanner />
      <PeriodFilter
        value={filter}
        onChange={setFilter}
        selectedDate={selectedDate}
        onSelectDate={setSelectedDate}
        accentColor={Colors.primary}
      />

      <CalorieBalanceCard
        stats={periodStats}
        periodLabel={
          isDayMode
            ? selectedDate === today
              ? 'Hoy'
              : selectedDate
            : TIME_FILTER_LABELS[filter]
        }
        dailyRecord={singleDayRecord}
      />

      <StatsGrid>
        <StatsRow>
          <StatCard
            title="Basal (BMR)"
            value={`${
              isDayMode
                ? singleDayRecord?.bmr ?? activeBmr.bmr
                : periodStats.avgBmr || activeBmr.bmr
            } kcal`}
            subtitle={
              (isDayMode ? singleDayRecord?.bmrSource : activeBmr.source) === 'bioimpedance'
                ? 'Fuente: Bioimpedancia'
                : 'Fuente: Ajustes'
            }
            icon="flame-outline"
            color={Colors.scale}
            bgLight={Colors.scaleBg}
          />
          <StatCard
            title="Pasos (NEAT)"
            value={`${
              isDayMode ? singleDayRecord?.stepCalories ?? 0 : periodStats.avgStepCalories
            } kcal`}
            subtitle={
              isDayMode
                ? `${(singleDayRecord?.steps ?? 0).toLocaleString('es-ES')} pasos`
                : `${stepsStats.avgSteps.toLocaleString('es-ES')} pasos/día`
            }
            icon="footsteps-outline"
            color={Colors.steps}
            bgLight={Colors.stepsBg}
          />
        </StatsRow>

        <StatsRow>
          <StatCard
            title="Entreno Fuerza"
            value={`${
              isDayMode
                ? singleDayRecord?.workoutCalories ?? 0
                : periodStats.avgWorkoutCalories
            } kcal`}
            subtitle={dayWorkoutSubtitle}
            icon="barbell-outline"
            color={Colors.gym}
            bgLight={Colors.gymBg}
          />
          <StatCard
            title={isDayMode ? 'Ingesta del Día' : 'Ingesta Media'}
            value={`${
              isDayMode ? singleDayRecord?.foodCalories ?? 0 : periodStats.avgFoodCalories
            } kcal`}
            subtitle={
              isDayMode
                ? selectedDayFood
                  ? `${selectedDayFood.meals.length} registro(s)${
                      selectedDayFood.hadAlcohol ? ' · Alcohol' : ''
                    }`
                  : 'Sin comidas en Sheet'
                : `${periodStats.daysWithFood} días con comida`
            }
            icon="restaurant-outline"
            color={Colors.nutrition}
            bgLight={Colors.nutritionBg}
          />
        </StatsRow>
      </StatsGrid>

      {isDayMode && singleDayRecord ? (
        <>
          <MacroBar
            title={
              selectedDate === today
                ? 'Macros de Hoy'
                : `Macros del ${formatShortDate(selectedDate)}`
            }
            protein={singleDayRecord.foodProtein}
            carbs={singleDayRecord.foodCarbs}
            fats={singleDayRecord.foodFats}
          />

          <Card>
            <CardHeader>
              <CardHeaderLeft>
                <IconBox $bg={Colors.nutritionBg}>
                  <Ionicons name="today" size={18} color={Colors.nutrition} />
                </IconBox>
                <HeaderTextWrap>
                  <CardTitle>Detalle de {selectedDate === today ? 'Hoy' : selectedDate}</CardTitle>
                  <CardSubtitle>Comidas y entrenamiento sincronizados del Sheet</CardSubtitle>
                </HeaderTextWrap>
              </CardHeaderLeft>
              {singleDayRecord.hadAlcohol ? (
                <MiniTag $bg={Colors.dangerBg}>
                  <MiniTagText $color={Colors.danger}>Alcohol</MiniTagText>
                </MiniTag>
              ) : null}
            </CardHeader>

            {!selectedDayFood && !selectedDaySport ? (
              <EmptyInlineText>
                Aún no hay filas para esta fecha en Google Sheets. Añade tus comidas o pasos en el
                Sheet y desliza hacia abajo para sincronizar.
              </EmptyInlineText>
            ) : (
              <DayDetailBlock>
                {selectedDayFood && selectedDayFood.meals.length > 0 ? (
                  <DaySubBlock>
                    <DaySubHeading>Comidas ({selectedDayFood.calories} kcal)</DaySubHeading>
                    {selectedDayFood.meals.map((meal, idx) => (
                      <DayMealRow key={`m_${idx}`}>
                        <DayMealInfo>
                          <DayMealMoment>{meal.momento.replace('_', ' ')}</DayMealMoment>
                          {meal.descripcionComida ? (
                            <DayMealDesc numberOfLines={2}>{meal.descripcionComida}</DayMealDesc>
                          ) : null}
                        </DayMealInfo>
                        <DayMealKcal>{Math.round(meal.caloriasKcal)} kcal</DayMealKcal>
                      </DayMealRow>
                    ))}
                  </DaySubBlock>
                ) : null}

                {selectedDaySport && selectedDaySport.exercises.length > 0 ? (
                  <DaySubBlock>
                    <DaySubHeading $color={Colors.gym}>
                      Entrenamiento ({singleDayRecord.workoutCalories} kcal ·{' '}
                      {selectedDaySport.totalVolumeKg.toLocaleString('es-ES')} kg)
                    </DaySubHeading>
                    {selectedDaySport.exercises.map((ex, idx) => (
                      <DayExerciseLine key={`e_${idx}`}>
                        • <Bold>{ex.ejercicio}</Bold>: {ex.series}×{ex.repeticiones}
                        {ex.pesoKg > 0 ? ` @ ${ex.pesoKg} kg` : ' (peso corporal)'}
                      </DayExerciseLine>
                    ))}
                  </DaySubBlock>
                ) : null}
              </DayDetailBlock>
            )}
          </Card>
        </>
      ) : null}

      <Card>
        <CardHeader>
          <CardHeaderLeft>
            <IconBox $bg={Colors.scaleBg}>
              <Ionicons name="scale" size={18} color={Colors.scale} />
            </IconBox>
            <HeaderTextWrap>
              <CardTitle>Peso y Composición Corporal</CardTitle>
              <CardSubtitle>
                Datos combinados: Báscula Bioimpedancia + Sheet{isDayMode ? ' (histórico)' : ''}
              </CardSubtitle>
            </HeaderTextWrap>
          </CardHeaderLeft>
        </CardHeader>

        {latestBodyPoint ? (
          <>
            <WeightHeroRow>
              <View>
                <WeightHeroValue>{latestBodyPoint.weightKg} kg</WeightHeroValue>
                <WeightHeroMeta>
                  Último: {latestBodyPoint.date} (
                  {latestBodyPoint.source === 'bioimpedance' ? 'Bioimpedancia' : 'Sheet'})
                </WeightHeroMeta>
              </View>

              {weightDelta !== null ? (
                <DeltaPill $bg={weightDelta <= 0 ? Colors.primaryBg : Colors.surplusBg}>
                  <Ionicons
                    name={weightDelta <= 0 ? 'trending-down' : 'trending-up'}
                    size={14}
                    color={weightDelta <= 0 ? Colors.primary : Colors.surplus}
                  />
                  <DeltaPillText $color={weightDelta <= 0 ? Colors.primary : Colors.surplus}>
                    {weightDelta > 0 ? `+${weightDelta}` : weightDelta} kg
                  </DeltaPillText>
                </DeltaPill>
              ) : null}
            </WeightHeroRow>

            {latestBioLog ? (
              <BioChipsRow>
                {latestBioLog.bmr > 0 ? (
                  <BioChip>
                    <BioChipLabel>BMR</BioChipLabel>
                    <BioChipValue>{latestBioLog.bmr} kcal</BioChipValue>
                  </BioChip>
                ) : null}
                {latestBioLog.bodyFat !== undefined ? (
                  <BioChip>
                    <BioChipLabel>% Grasa</BioChipLabel>
                    <BioChipValue>{latestBioLog.bodyFat}%</BioChipValue>
                  </BioChip>
                ) : null}
                {latestBioLog.skeletalMuscleMass !== undefined ? (
                  <BioChip>
                    <BioChipLabel>Músc. Esq.</BioChipLabel>
                    <BioChipValue>{latestBioLog.skeletalMuscleMass} kg</BioChipValue>
                  </BioChip>
                ) : latestBioLog.muscleMass !== undefined ? (
                  <BioChip>
                    <BioChipLabel>Músculo</BioChipLabel>
                    <BioChipValue>{latestBioLog.muscleMass} kg</BioChipValue>
                  </BioChip>
                ) : null}
                {latestBioLog.visceralFat !== undefined ? (
                  <BioChip>
                    <BioChipLabel>Visceral</BioChipLabel>
                    <BioChipValue>{latestBioLog.visceralFat}</BioChipValue>
                  </BioChip>
                ) : null}
              </BioChipsRow>
            ) : null}

            {chartBodyPoints.length >= 2 ? (
              <MiniChartContainer>
                {chartBodyPoints.map((pt) => {
                  const normalized = (pt.weightKg - minWeight) / weightRange;
                  const heightPct = Math.round(28 + normalized * 64);
                  const barColor = pt.source === 'bioimpedance' ? Colors.scale : Colors.steps;
                  return (
                    <MiniBarCol key={pt.date}>
                      <MiniBarTopLabel>{pt.weightKg}</MiniBarTopLabel>
                      <MiniBarTrack>
                        <MiniBarFill $heightPct={heightPct} $color={barColor} />
                      </MiniBarTrack>
                      <MiniBarDate>{formatShortDate(pt.date)}</MiniBarDate>
                    </MiniBarCol>
                  );
                })}
              </MiniChartContainer>
            ) : null}

            <LegendInline>
              <LegendInlineItem>
                <DotSmall $color={Colors.scale} />
                <LegendInlineText>Bioimpedancia</LegendInlineText>
              </LegendInlineItem>
              <LegendInlineItem>
                <DotSmall $color={Colors.steps} />
                <LegendInlineText>Google Sheet</LegendInlineText>
              </LegendInlineItem>
            </LegendInline>
          </>
        ) : (
          <EmptyInlineText>
            Sin registros de peso en este periodo. Añade tus pesajes en la pestaña
            &quot;Bascula&quot; o &quot;Deporte&quot; de Google Sheets y sincroniza.
          </EmptyInlineText>
        )}
      </Card>

      <Card>
        <CardHeader>
          <CardHeaderLeft>
            <IconBox $bg={Colors.primaryBg}>
              <Ionicons name="shield-checkmark" size={18} color={Colors.primary} />
            </IconBox>
            <HeaderTextWrap>
              <CardTitle>Días Sin Alcohol</CardTitle>
              <CardSubtitle>Racha actual y adherencia semanal/mensual</CardSubtitle>
            </HeaderTextWrap>
          </CardHeaderLeft>
        </CardHeader>

        <AlcoholHeroRow>
          <AlcoholStreakBox>
            <AlcoholStreakLabel>RACHA ACTUAL</AlcoholStreakLabel>
            <AlcoholStreakValue>
              {alcoholStats.currentStreakDays} <AlcoholStreakUnit>días</AlcoholStreakUnit>
            </AlcoholStreakValue>
            <AlcoholStreakSub>Mejor racha: {alcoholStats.bestStreakDays} días</AlcoholStreakSub>
          </AlcoholStreakBox>

          <AlcoholPctsCol>
            <AlcoholBarGroup>
              <AlcoholBarHeader>
                <AlcoholBarLabel>Últimos 7 días</AlcoholBarLabel>
                <AlcoholBarValue>{alcoholStats.weeklyFreePct}%</AlcoholBarValue>
              </AlcoholBarHeader>
              <ProgressTrack $height={7}>
                <ProgressFill
                  $widthPct={alcoholStats.weeklyFreePct}
                  $color={alcoholStats.weeklyFreePct >= 80 ? Colors.primary : Colors.surplus}
                />
              </ProgressTrack>
              <AlcoholBarHint>
                {alcoholStats.weeklyAlcoholDays} día(s) con alcohol de{' '}
                {alcoholStats.weeklyTrackedDays} reg.
              </AlcoholBarHint>
            </AlcoholBarGroup>

            <AlcoholBarGroup>
              <AlcoholBarHeader>
                <AlcoholBarLabel>Últimos 30 días</AlcoholBarLabel>
                <AlcoholBarValue>{alcoholStats.monthlyFreePct}%</AlcoholBarValue>
              </AlcoholBarHeader>
              <ProgressTrack $height={7}>
                <ProgressFill
                  $widthPct={alcoholStats.monthlyFreePct}
                  $color={alcoholStats.monthlyFreePct >= 80 ? Colors.primary : Colors.surplus}
                />
              </ProgressTrack>
              <AlcoholBarHint>
                {alcoholStats.monthlyAlcoholDays} día(s) con alcohol de{' '}
                {alcoholStats.monthlyTrackedDays} reg.
              </AlcoholBarHint>
            </AlcoholBarGroup>
          </AlcoholPctsCol>
        </AlcoholHeroRow>
      </Card>

      {!isDayMode ? (
        <Card>
          <SectionMiniTitle>Últimos Días Registrados</SectionMiniTitle>
          {recentDailyRecords.length === 0 ? (
            <EmptyInlineText>Aún no hay registros sincronizados en este periodo.</EmptyInlineText>
          ) : (
            recentDailyRecords.map((day) => {
              const balColor = !day.hasFoodLog
                ? Colors.textMuted
                : day.netBalance <= 0
                ? Colors.primary
                : Colors.surplus;
              return (
                <DailyRow key={day.date}>
                  <DailyLeft>
                    <DailyDate>{day.date}</DailyDate>
                    <DailyBadges>
                      {day.hasGym ? (
                        <MiniTag $bg={Colors.gymBg}>
                          <MiniTagText $color={Colors.gym}>Gym</MiniTagText>
                        </MiniTag>
                      ) : null}
                      {day.hasHome ? (
                        <MiniTag $bg={Colors.stepsBg}>
                          <MiniTagText $color={Colors.steps}>Casa</MiniTagText>
                        </MiniTag>
                      ) : null}
                      {day.hadAlcohol ? (
                        <MiniTag $bg={Colors.dangerBg}>
                          <MiniTagText $color={Colors.danger}>Alcohol</MiniTagText>
                        </MiniTag>
                      ) : null}
                    </DailyBadges>
                  </DailyLeft>

                  <DailyRight>
                    <DailySub>
                      {day.hasFoodLog ? `${day.foodCalories}` : '--'} / {day.totalBurned} kcal
                    </DailySub>
                    <DailyBalance $color={balColor}>
                      {day.hasFoodLog
                        ? `${day.netBalance > 0 ? '+' : ''}${day.netBalance} kcal`
                        : 'Sin comida'}
                    </DailyBalance>
                  </DailyRight>
                </DailyRow>
              );
            })
          )}
        </Card>
      ) : null}
    </ScreenScroll>
  );
}
