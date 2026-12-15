import React from 'react';
import { screen } from '@testing-library/react-native';
import { CalorieBalanceCard } from '@/components/CalorieBalanceCard/CalorieBalanceCard';
import { renderWithTheme } from '@/test-utils/renderWithTheme';
import { DailyEnergyRecord, PeriodEnergyStats } from '@/types';

const baseStats: PeriodEnergyStats = {
  daysTotal: 7,
  daysWithFood: 7,
  daysWithSteps: 7,
  avgBmr: 1857,
  avgStepCalories: 480,
  avgWorkoutCalories: 200,
  avgTotalBurned: 2537,
  avgFoodCalories: 2100,
  avgNetBalance: -437,
  accumulatedNetBalance: -3059,
  avgProtein: 155,
  avgCarbs: 200,
  avgFats: 60,
  proteinPctKcal: 32,
  carbsPctKcal: 41,
  fatsPctKcal: 27,
};

describe('<CalorieBalanceCard />', () => {
  it('renders average daily deficit and accumulated balance in period mode', async () => {
    await renderWithTheme(<CalorieBalanceCard stats={baseStats} periodLabel="Semana" />);

    expect(screen.getByText('DÉFICIT MEDIO')).toBeTruthy();
    expect(screen.getByTestId('balance-net-value')).toHaveTextContent('-437');
    expect(screen.getByText('kcal / día')).toBeTruthy();
    expect(screen.getByText('Balance acumulado del periodo:')).toBeTruthy();
  });

  it('renders single-day surplus state with daily margin copy', async () => {
    const dailyRecord: DailyEnergyRecord = {
      date: '2026-12-10',
      bmr: 1857,
      bmrSource: 'settings',
      referenceWeightKg: 84,
      weightSource: 'fallback',
      steps: 5000,
      stepCalories: 240,
      workoutCalories: 0,
      workoutBaseCalories: 0,
      workoutVolumeBonusCalories: 0,
      workoutVolumeKg: 0,
      totalBurned: 2097,
      foodCalories: 2450,
      foodProtein: 140,
      foodCarbs: 260,
      foodFats: 85,
      hasFoodLog: true,
      hadAlcohol: false,
      isTrainingDay: false,
      hasGym: false,
      hasHome: false,
      netBalance: 353,
      isDeficit: false,
    };

    await renderWithTheme(
      <CalorieBalanceCard stats={baseStats} periodLabel="Hoy" dailyRecord={dailyRecord} />
    );

    expect(screen.getByText('EN SUPERÁVIT')).toBeTruthy();
    expect(screen.getByTestId('balance-net-value')).toHaveTextContent('+353');
    expect(screen.getByText('kcal netas')).toBeTruthy();
    expect(screen.getByText('Por encima del gasto diario:')).toBeTruthy();
  });
});
