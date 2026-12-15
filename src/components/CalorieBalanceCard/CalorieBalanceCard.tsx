import React from 'react';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/theme';
import { DailyEnergyRecord, PeriodEnergyStats } from '@/types';
import {
  Bold,
  Container,
  EquationCard,
  EquationText,
  EquationTitle,
  MainNumberRow,
  NetAmount,
  NetUnit,
  PeriodCaption,
  ProgressFill,
  ProgressLabel,
  ProgressLabels,
  ProgressSection,
  ProgressTrack,
  SecondaryLabel,
  SecondaryRow,
  SecondaryValue,
  StatusBadge,
  StatusBadgeText,
  Token,
  TopRow,
} from './CalorieBalanceCard.styles';

export interface CalorieBalanceCardProps {
  stats: PeriodEnergyStats;
  periodLabel: string;
  dailyRecord?: DailyEnergyRecord | null;
}

const formatSignedKcal = (value: number): string => {
  if (value > 0) return `+${value.toLocaleString('es-ES')}`;
  return value.toLocaleString('es-ES');
};

export const CalorieBalanceCard: React.FC<CalorieBalanceCardProps> = ({
  stats,
  periodLabel,
  dailyRecord,
}) => {
  const isSingleDay = Boolean(dailyRecord);

  const bmr = isSingleDay ? dailyRecord!.bmr : stats.avgBmr;
  const stepCalories = isSingleDay ? dailyRecord!.stepCalories : stats.avgStepCalories;
  const workoutCalories = isSingleDay
    ? dailyRecord!.workoutCalories
    : stats.avgWorkoutCalories;
  const totalBurned = isSingleDay ? dailyRecord!.totalBurned : stats.avgTotalBurned;
  const foodCalories = isSingleDay ? dailyRecord!.foodCalories : stats.avgFoodCalories;
  const netBalance = isSingleDay ? dailyRecord!.netBalance : stats.avgNetBalance;
  const hasFoodData = isSingleDay ? dailyRecord!.hasFoodLog : stats.daysWithFood > 0;

  // Net balance = ingested calories - total burned (negative = deficit, positive = surplus)
  const isDeficit = netBalance <= 0;

  const statusColor = !hasFoodData
    ? isSingleDay
      ? Colors.primary
      : Colors.textMuted
    : isDeficit
    ? Colors.primary
    : Colors.surplus;

  const statusBg = !hasFoodData
    ? isSingleDay
      ? Colors.primaryBg
      : Colors.background
    : isDeficit
    ? Colors.primaryBg
    : Colors.surplusBg;

  const statusIcon: keyof typeof Ionicons.glyphMap = !hasFoodData
    ? isSingleDay
      ? 'today-outline'
      : 'analytics-outline'
    : isDeficit
    ? 'flame'
    : 'trending-up';

  const statusLabel = isSingleDay
    ? !hasFoodData
      ? 'SIN COMIDAS AÚN'
      : isDeficit
      ? 'EN DÉFICIT'
      : 'EN SUPERÁVIT'
    : !hasFoodData
    ? 'SIN DATOS DE COMIDA'
    : isDeficit
    ? 'DÉFICIT MEDIO'
    : 'SUPERÁVIT MEDIO';

  const consumedRatio = totalBurned > 0 ? Math.min(foodCalories / totalBurned, 1) : 0;

  return (
    <Container>
      <TopRow>
        <StatusBadge $bg={statusBg}>
          <Ionicons name={statusIcon} size={15} color={statusColor} />
          <StatusBadgeText $color={statusColor}>{statusLabel}</StatusBadgeText>
        </StatusBadge>
        <PeriodCaption>
          {isSingleDay
            ? periodLabel
            : `${periodLabel}${stats.daysWithFood > 0 ? ` · ${stats.daysWithFood} d` : ''}`}
        </PeriodCaption>
      </TopRow>

      <MainNumberRow>
        <NetAmount $color={statusColor} testID="balance-net-value">
          {isSingleDay || hasFoodData ? formatSignedKcal(netBalance) : '--'}
        </NetAmount>
        <NetUnit>{isSingleDay ? 'kcal netas' : 'kcal / día'}</NetUnit>
      </MainNumberRow>

      {isSingleDay ? (
        <SecondaryRow>
          <SecondaryLabel>
            {isDeficit ? 'Margen hasta mantenimiento:' : 'Por encima del gasto diario:'}
          </SecondaryLabel>
          <SecondaryValue $color={statusColor}>
            {isDeficit
              ? `${Math.abs(netBalance).toLocaleString('es-ES')} kcal`
              : `+${netBalance.toLocaleString('es-ES')} kcal`}
          </SecondaryValue>
        </SecondaryRow>
      ) : (
        <SecondaryRow>
          <SecondaryLabel>Balance acumulado del periodo:</SecondaryLabel>
          <SecondaryValue
            $color={
              !hasFoodData
                ? Colors.textMuted
                : stats.accumulatedNetBalance <= 0
                ? Colors.primary
                : Colors.surplus
            }>
            {hasFoodData ? `${formatSignedKcal(stats.accumulatedNetBalance)} kcal` : '-- kcal'}
          </SecondaryValue>
        </SecondaryRow>
      )}

      <ProgressSection>
        <ProgressTrack>
          <ProgressFill
            $widthPct={Math.round(consumedRatio * 100)}
            $color={isDeficit ? Colors.nutrition : Colors.surplus}
          />
        </ProgressTrack>
        <ProgressLabels>
          <ProgressLabel>
            {isSingleDay ? 'Ingesta del día:' : 'Ingesta media:'}{' '}
            <Bold>{foodCalories.toLocaleString('es-ES')} kcal</Bold>
          </ProgressLabel>
          <ProgressLabel>
            {isSingleDay ? 'Gasto del día:' : 'Gasto medio:'}{' '}
            <Bold>{totalBurned.toLocaleString('es-ES')} kcal</Bold>
          </ProgressLabel>
        </ProgressLabels>
      </ProgressSection>

      <EquationCard>
        <EquationTitle>
          {isSingleDay
            ? 'Desglose del día (Ingesta - TDEE):'
            : 'Desglose medio diario (Ingesta - TDEE):'}
        </EquationTitle>
        <EquationText>
          <Token $color={Colors.nutrition}>{foodCalories}</Token> - (
          <Token $color={Colors.scale}>Basal {bmr}</Token> +{' '}
          <Token $color={Colors.steps}>Pasos {stepCalories}</Token> +{' '}
          <Token $color={Colors.gym}>Entreno {workoutCalories}</Token>) ={' '}
          <Token $color={statusColor} $heavy>
            {isSingleDay || hasFoodData ? `${formatSignedKcal(netBalance)} kcal` : '--'}
          </Token>
        </EquationText>
      </EquationCard>
    </Container>
  );
};
