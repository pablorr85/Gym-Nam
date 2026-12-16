import React from 'react';
import {
  BarSegment,
  BarTrack,
  Container,
  Dot,
  HeaderRow,
  LegendCard,
  LegendGrams,
  LegendHeader,
  LegendLabel,
  LegendPct,
  LegendRow,
  Subtitle,
  Title,
} from './MacroBar.styles';

export interface MacroBarProps {
  protein: number;
  carbs: number;
  fats: number;
  proteinPctKcal?: number;
  carbsPctKcal?: number;
  fatsPctKcal?: number;
  title?: string;
}

// Organic editorial macro tones (sage, warm grain ochre, dusty clay rose)
const MACRO_COLORS = {
  protein: '#2A6B57',
  carbs: '#C6882B',
  fats: '#9A5563',
} as const;

export const MacroBar: React.FC<MacroBarProps> = ({
  protein,
  carbs,
  fats,
  proteinPctKcal,
  carbsPctKcal,
  fatsPctKcal,
  title = 'Reparto Medio de Macros',
}) => {
  const pKcal = (protein || 0) * 4;
  const cKcal = (carbs || 0) * 4;
  const fKcal = (fats || 0) * 9;
  const totalKcal = pKcal + cKcal + fKcal;

  const pPct =
    proteinPctKcal !== undefined
      ? proteinPctKcal
      : totalKcal > 0
      ? Math.round((pKcal / totalKcal) * 100)
      : 0;
  const cPct =
    carbsPctKcal !== undefined
      ? carbsPctKcal
      : totalKcal > 0
      ? Math.round((cKcal / totalKcal) * 100)
      : 0;
  const fPct =
    fatsPctKcal !== undefined
      ? fatsPctKcal
      : totalKcal > 0
      ? Math.max(0, 100 - pPct - cPct)
      : 0;

  const hasMacros = totalKcal > 0;

  return (
    <Container>
      <HeaderRow>
        <Title>{title}</Title>
        <Subtitle>% calórico (4 · 4 · 9 kcal/g)</Subtitle>
      </HeaderRow>

      <BarTrack>
        <BarSegment $flex={hasMacros ? Math.max(pPct, 2) : 1} $color={MACRO_COLORS.protein} />
        <BarSegment $flex={hasMacros ? Math.max(cPct, 2) : 1} $color={MACRO_COLORS.carbs} />
        <BarSegment $flex={hasMacros ? Math.max(fPct, 2) : 1} $color={MACRO_COLORS.fats} />
      </BarTrack>

      <LegendRow>
        <LegendCard>
          <LegendHeader>
            <Dot $color={MACRO_COLORS.protein} />
            <LegendLabel>Proteínas</LegendLabel>
          </LegendHeader>
          <LegendGrams>{Math.round(protein)} g</LegendGrams>
          <LegendPct $color={MACRO_COLORS.protein}>{pPct}% kcal</LegendPct>
        </LegendCard>

        <LegendCard>
          <LegendHeader>
            <Dot $color={MACRO_COLORS.carbs} />
            <LegendLabel>Carbos</LegendLabel>
          </LegendHeader>
          <LegendGrams>{Math.round(carbs)} g</LegendGrams>
          <LegendPct $color={MACRO_COLORS.carbs}>{cPct}% kcal</LegendPct>
        </LegendCard>

        <LegendCard>
          <LegendHeader>
            <Dot $color={MACRO_COLORS.fats} />
            <LegendLabel>Grasas</LegendLabel>
          </LegendHeader>
          <LegendGrams>{Math.round(fats)} g</LegendGrams>
          <LegendPct $color={MACRO_COLORS.fats}>{fPct}% kcal</LegendPct>
        </LegendCard>
      </LegendRow>
    </Container>
  );
};
