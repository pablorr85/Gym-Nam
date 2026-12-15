import React, { useMemo, useState } from 'react';
import { RefreshControl } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/theme';
import { TimeFilter } from '@/types';
import { useAnalyticsData } from '@/hooks/useAnalyticsData';
import {
  computeTrainingVsRestComparison,
  formatPeriodCaption,
  getTodayDateString,
  isDateInFilter,
} from '@/services/analyticsService';
import { MacroBar, PeriodFilter, StatCard, SyncStatusBanner } from '@/components';
import {
  Bold,
  Card,
  CardHeader,
  CardSubtitle,
  CardTitle,
  EmptyCard,
  EmptyCardSub,
  EmptyCardTitle,
  EmptyInlineText,
  HeaderTextWrap,
  IconBox,
  MiniTag,
  MiniTagText,
  ScreenScroll,
  SectionTitle,
  StatsRow,
} from '@/theme/primitives';
import {
  CompareBalancePill,
  CompareBalanceText,
  CompareCol,
  CompareColHeader,
  CompareColTitle,
  CompareKcal,
  CompareRow,
  CompareSub,
  DayBalance,
  DayCalories,
  DayCard,
  DayDate,
  DayLeft,
  DayMacros,
  DayRightCol,
  DayTitleRow,
  DayTopRow,
  InsightBox,
  InsightText,
  MealDesc,
  MealKcal,
  MealLeft,
  MealMoment,
  MealRow,
  MealsList,
} from './NutritionScreen.styles';

const formatSigned = (val: number): string =>
  val > 0 ? `+${val.toLocaleString('es-ES')}` : val.toLocaleString('es-ES');

export function NutritionScreen() {
  const today = getTodayDateString();
  const [filter, setFilter] = useState<TimeFilter>('day');
  const [selectedDate, setSelectedDate] = useState<string>(today);

  const {
    isSyncing,
    isDayMode,
    foodByDate,
    singleDayRecord,
    filteredRecords,
    periodStats,
    refresh,
  } = useAnalyticsData(filter, selectedDate);

  const comparison = useMemo(
    () => computeTrainingVsRestComparison(filteredRecords),
    [filteredRecords]
  );

  const recentFoodDays = useMemo(
    () =>
      Object.values(foodByDate)
        .filter((d) => isDateInFilter(d.date, filter, undefined, selectedDate))
        .sort((a, b) => b.date.localeCompare(a.date))
        .slice(0, 15),
    [foodByDate, filter, selectedDate]
  );

  const energyByDate = useMemo(() => {
    const map: Record<string, (typeof filteredRecords)[number]> = {};
    for (const r of filteredRecords) map[r.date] = r;
    return map;
  }, [filteredRecords]);

  const kcalDiffTrainVsRest =
    comparison.trainingDaysCount > 0 && comparison.restDaysCount > 0
      ? comparison.trainingAvgCalories - comparison.restAvgCalories
      : null;

  const activeNetBalance = isDayMode
    ? singleDayRecord?.netBalance ?? 0
    : periodStats.avgNetBalance;

  return (
    <ScreenScroll
      refreshControl={
        <RefreshControl
          refreshing={isSyncing}
          onRefresh={refresh}
          tintColor={Colors.nutrition}
          colors={[Colors.nutrition]}
        />
      }>
      <SyncStatusBanner />
      <PeriodFilter
        value={filter}
        onChange={setFilter}
        selectedDate={selectedDate}
        onSelectDate={setSelectedDate}
        accentColor={Colors.nutrition}
      />

      <StatsRow>
        <StatCard
          title={isDayMode ? 'Ingesta del Día' : 'Ingesta Media'}
          value={`${(isDayMode
            ? singleDayRecord?.foodCalories ?? 0
            : periodStats.avgFoodCalories
          ).toLocaleString('es-ES')} kcal`}
          subtitle={
            isDayMode
              ? selectedDate === today
                ? `Hoy · TDEE ${singleDayRecord?.totalBurned ?? 0} kcal`
                : `${selectedDate} · TDEE ${singleDayRecord?.totalBurned ?? 0} kcal`
              : `${formatPeriodCaption(filter, selectedDate, today)} · ${periodStats.daysWithFood} días`
          }
          icon="restaurant"
          color={Colors.nutrition}
          bgLight={Colors.nutritionBg}
        />
        <StatCard
          title={isDayMode ? 'Balance del Día' : 'Balance Medio'}
          value={
            isDayMode
              ? `${formatSigned(singleDayRecord?.netBalance ?? 0)} kcal`
              : periodStats.daysWithFood > 0
              ? `${formatSigned(periodStats.avgNetBalance)} kcal`
              : '-- kcal'
          }
          subtitle={
            isDayMode
              ? !singleDayRecord?.hasFoodLog
                ? 'Sin comidas aún'
                : activeNetBalance <= 0
                ? 'En déficit'
                : 'En superávit'
              : periodStats.daysWithFood === 0
              ? 'Sin registros'
              : activeNetBalance <= 0
              ? 'En déficit medio'
              : 'En superávit medio'
          }
          icon={activeNetBalance <= 0 ? 'flame' : 'trending-up'}
          color={activeNetBalance <= 0 ? Colors.primary : Colors.surplus}
          bgLight={activeNetBalance <= 0 ? Colors.primaryBg : Colors.surplusBg}
        />
      </StatsRow>

      <MacroBar
        title={
          isDayMode
            ? `Macros (${selectedDate === today ? 'Hoy' : selectedDate})`
            : `Macros (${formatPeriodCaption(filter, selectedDate, today)})`
        }
        protein={isDayMode ? singleDayRecord?.foodProtein ?? 0 : periodStats.avgProtein}
        carbs={isDayMode ? singleDayRecord?.foodCarbs ?? 0 : periodStats.avgCarbs}
        fats={isDayMode ? singleDayRecord?.foodFats ?? 0 : periodStats.avgFats}
        proteinPctKcal={isDayMode ? undefined : periodStats.proteinPctKcal}
        carbsPctKcal={isDayMode ? undefined : periodStats.carbsPctKcal}
        fatsPctKcal={isDayMode ? undefined : periodStats.fatsPctKcal}
      />

      {!isDayMode ? (
        <Card>
          <CardHeader>
            <IconBox $bg={Colors.nutritionBg}>
              <Ionicons name="git-compare-outline" size={18} color={Colors.nutrition} />
            </IconBox>
            <HeaderTextWrap>
              <CardTitle>Entrenamiento vs. Descanso</CardTitle>
              <CardSubtitle>Comparativa de ingesta y balance calórico medio</CardSubtitle>
            </HeaderTextWrap>
          </CardHeader>

          {comparison.trainingDaysCount === 0 && comparison.restDaysCount === 0 ? (
            <EmptyInlineText>
              Sin días de comida suficientes en este periodo para comparar.
            </EmptyInlineText>
          ) : (
            <>
              <CompareRow>
                <CompareCol>
                  <CompareColHeader>
                    <Ionicons name="barbell" size={14} color={Colors.gym} />
                    <CompareColTitle $color={Colors.gym}>
                      Días Entreno ({comparison.trainingDaysCount})
                    </CompareColTitle>
                  </CompareColHeader>

                  <CompareKcal>
                    {comparison.trainingDaysCount > 0
                      ? `${comparison.trainingAvgCalories.toLocaleString('es-ES')} kcal`
                      : '--'}
                  </CompareKcal>
                  <CompareSub>
                    TDEE: {comparison.trainingAvgBurned.toLocaleString('es-ES')} kcal
                  </CompareSub>
                  <CompareSub>Proteína: {comparison.trainingAvgProtein} g</CompareSub>
                  <CompareBalancePill
                    $bg={
                      comparison.trainingAvgBalance <= 0 ? Colors.primaryBg : Colors.surplusBg
                    }>
                    <CompareBalanceText
                      $color={
                        comparison.trainingAvgBalance <= 0 ? Colors.primary : Colors.surplus
                      }>
                      {comparison.trainingDaysCount > 0
                        ? `${formatSigned(comparison.trainingAvgBalance)} kcal`
                        : '--'}
                    </CompareBalanceText>
                  </CompareBalancePill>
                </CompareCol>

                <CompareCol>
                  <CompareColHeader>
                    <Ionicons name="bed-outline" size={14} color={Colors.steps} />
                    <CompareColTitle $color={Colors.steps}>
                      Descanso ({comparison.restDaysCount})
                    </CompareColTitle>
                  </CompareColHeader>

                  <CompareKcal>
                    {comparison.restDaysCount > 0
                      ? `${comparison.restAvgCalories.toLocaleString('es-ES')} kcal`
                      : '--'}
                  </CompareKcal>
                  <CompareSub>
                    TDEE: {comparison.restAvgBurned.toLocaleString('es-ES')} kcal
                  </CompareSub>
                  <CompareSub>Proteína: {comparison.restAvgProtein} g</CompareSub>
                  <CompareBalancePill
                    $bg={comparison.restAvgBalance <= 0 ? Colors.primaryBg : Colors.surplusBg}>
                    <CompareBalanceText
                      $color={comparison.restAvgBalance <= 0 ? Colors.primary : Colors.surplus}>
                      {comparison.restDaysCount > 0
                        ? `${formatSigned(comparison.restAvgBalance)} kcal`
                        : '--'}
                    </CompareBalanceText>
                  </CompareBalancePill>
                </CompareCol>
              </CompareRow>

              {kcalDiffTrainVsRest !== null ? (
                <InsightBox>
                  <Ionicons name="bulb-outline" size={15} color={Colors.nutrition} />
                  <InsightText>
                    En días de entreno ingieres{' '}
                    <Bold>{formatSigned(kcalDiffTrainVsRest)} kcal/día</Bold> respecto a días de
                    descanso.
                  </InsightText>
                </InsightBox>
              ) : null}
            </>
          )}
        </Card>
      ) : null}

      <SectionTitle>Registro Diario de Comidas ({recentFoodDays.length})</SectionTitle>

      {recentFoodDays.length === 0 ? (
        <EmptyCard>
          <Ionicons name="restaurant-outline" size={36} color={Colors.textMuted} />
          <EmptyCardTitle>Sin comidas en este periodo</EmptyCardTitle>
          <EmptyCardSub>
            Añade tus registros en la pestaña &quot;Comida&quot; de Google Sheets y desliza hacia
            abajo para sincronizar.
          </EmptyCardSub>
        </EmptyCard>
      ) : (
        recentFoodDays.map((day) => {
          const energy = energyByDate[day.date];
          const balance = energy?.netBalance ?? null;
          return (
            <DayCard key={day.date}>
              <DayTopRow>
                <DayLeft>
                  <DayTitleRow>
                    <DayDate>{day.date}</DayDate>
                    {energy?.isTrainingDay ? (
                      <MiniTag $bg={Colors.gymBg}>
                        <MiniTagText $color={Colors.gym}>Entreno</MiniTagText>
                      </MiniTag>
                    ) : null}
                    {day.hadAlcohol ? (
                      <MiniTag $bg={Colors.dangerBg}>
                        <Ionicons name="wine" size={10} color={Colors.danger} />
                        <MiniTagText $color={Colors.danger}>Alcohol</MiniTagText>
                      </MiniTag>
                    ) : null}
                  </DayTitleRow>
                  <DayMacros>
                    P: <Bold>{Math.round(day.protein)}g</Bold> · C:{' '}
                    <Bold>{Math.round(day.carbs)}g</Bold> · G:{' '}
                    <Bold>{Math.round(day.fats)}g</Bold>
                  </DayMacros>
                </DayLeft>

                <DayRightCol>
                  <DayCalories>{day.calories} kcal</DayCalories>
                  {balance !== null ? (
                    <DayBalance $color={balance <= 0 ? Colors.primary : Colors.surplus}>
                      {formatSigned(balance)} kcal
                    </DayBalance>
                  ) : null}
                </DayRightCol>
              </DayTopRow>

              <MealsList>
                {day.meals.map((meal, idx) => (
                  <MealRow key={`${day.date}_${idx}`}>
                    <MealLeft>
                      <MealMoment>{meal.momento.replace('_', ' ')}</MealMoment>
                      {meal.descripcionComida ? (
                        <MealDesc numberOfLines={2}>{meal.descripcionComida}</MealDesc>
                      ) : null}
                    </MealLeft>
                    <MealKcal>{Math.round(meal.caloriasKcal)} kcal</MealKcal>
                  </MealRow>
                ))}
              </MealsList>
            </DayCard>
          );
        })
      )}
    </ScreenScroll>
  );
}
