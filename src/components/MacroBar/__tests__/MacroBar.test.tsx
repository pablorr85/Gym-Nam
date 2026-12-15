import React from 'react';
import { screen } from '@testing-library/react-native';
import { MacroBar } from '@/components/MacroBar/MacroBar';
import { renderWithTheme } from '@/test-utils/renderWithTheme';

describe('<MacroBar />', () => {
  it('renders grams and computes 4-4-9 caloric percentages accurately', async () => {
    // P: 150*4 = 600 (30%), C: 200*4 = 800 (40%), F: 66.7*9 = 600 (30%)
    await renderWithTheme(
      <MacroBar title="Macros de Hoy" protein={150} carbs={200} fats={66.7} />
    );

    expect(screen.getByText('Macros de Hoy')).toBeTruthy();
    expect(screen.getByText('150 g')).toBeTruthy();
    expect(screen.getByText('200 g')).toBeTruthy();
    expect(screen.getByText('67 g')).toBeTruthy();
    expect(screen.getAllByText('30% kcal')).toHaveLength(2);
    expect(screen.getByText('40% kcal')).toBeTruthy();
  });
});
