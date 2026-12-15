import { styled } from 'styled-components/native';

export const StatsGrid = styled.View`
  margin-bottom: 4px;
`;

export const DayDetailBlock = styled.View`
  gap: 12px;
`;

export const DaySubBlock = styled.View`
  background-color: ${({ theme }) => theme.colors.background};
  border-radius: 12px;
  padding: 12px;
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.border};
  gap: 6px;
`;

export const DaySubHeading = styled.Text<{ $color?: string }>`
  font-size: 11px;
  font-weight: 800;
  color: ${({ $color, theme }) => $color ?? theme.colors.nutrition};
  text-transform: uppercase;
  letter-spacing: 0.4px;
  margin-bottom: 2px;
`;

export const DayMealRow = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: flex-start;
  gap: 8px;
`;

export const DayMealInfo = styled.View`
  flex: 1;
`;

export const DayMealMoment = styled.Text`
  font-size: 11px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
`;

export const DayMealDesc = styled.Text`
  font-size: 11px;
  color: ${({ theme }) => theme.colors.textMuted};
`;

export const DayMealKcal = styled.Text`
  font-size: 12px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
`;

export const DayExerciseLine = styled.Text`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 18px;
`;

export const WeightHeroRow = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
`;

export const WeightHeroValue = styled.Text`
  font-size: 30px;
  font-weight: 900;
  color: ${({ theme }) => theme.colors.text};
  letter-spacing: -0.5px;
`;

export const WeightHeroMeta = styled.Text`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-top: 2px;
`;

export const DeltaPill = styled.View<{ $bg: string }>`
  flex-direction: row;
  align-items: center;
  gap: 4px;
  padding-horizontal: 10px;
  padding-vertical: 6px;
  border-radius: 10px;
  background-color: ${({ $bg }) => $bg};
`;

export const DeltaPillText = styled.Text<{ $color: string }>`
  font-size: 13px;
  font-weight: 800;
  color: ${({ $color }) => $color};
`;

export const BioChipsRow = styled.View`
  flex-direction: row;
  gap: 8px;
  margin-bottom: 14px;
`;

export const BioChip = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.background};
  border-radius: 10px;
  padding: 9px;
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.border};
`;

export const BioChipLabel = styled.Text`
  font-size: 10px;
  color: ${({ theme }) => theme.colors.textMuted};
  font-weight: 700;
  text-transform: uppercase;
`;

export const BioChipValue = styled.Text`
  font-size: 14px;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.scale};
  margin-top: 3px;
`;

export const MiniChartContainer = styled.View`
  flex-direction: row;
  align-items: flex-end;
  justify-content: space-between;
  height: 112px;
  background-color: ${({ theme }) => theme.colors.background};
  border-radius: 12px;
  padding-horizontal: 8px;
  padding-top: 10px;
  padding-bottom: 8px;
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.border};
  gap: 4px;
`;

export const MiniBarCol = styled.View`
  flex: 1;
  align-items: center;
  height: 100%;
  justify-content: flex-end;
`;

export const MiniBarTopLabel = styled.Text`
  font-size: 9px;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-weight: 700;
  margin-bottom: 3px;
`;

export const MiniBarTrack = styled.View`
  flex: 1;
  width: 65%;
  justify-content: flex-end;
  align-items: center;
`;

export const MiniBarFill = styled.View<{ $heightPct: number; $color: string }>`
  width: 100%;
  height: ${({ $heightPct }) => `${$heightPct}%`};
  background-color: ${({ $color }) => $color};
  border-radius: 4px;
  min-height: 6px;
`;

export const MiniBarDate = styled.Text`
  font-size: 9px;
  color: ${({ theme }) => theme.colors.textMuted};
  margin-top: 4px;
`;

export const LegendInline = styled.View`
  flex-direction: row;
  gap: 14px;
  margin-top: 10px;
`;

export const LegendInlineItem = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 5px;
`;

export const DotSmall = styled.View<{ $color: string }>`
  width: 8px;
  height: 8px;
  border-radius: 4px;
  background-color: ${({ $color }) => $color};
`;

export const LegendInlineText = styled.Text`
  font-size: 11px;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

export const AlcoholHeroRow = styled.View`
  flex-direction: row;
  gap: 12px;
`;

export const AlcoholStreakBox = styled.View`
  width: 118px;
  background-color: ${({ theme }) => theme.colors.background};
  border-radius: 12px;
  padding: 12px;
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.border};
  justify-content: center;
`;

export const AlcoholStreakLabel = styled.Text`
  font-size: 10px;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.primary};
  letter-spacing: 0.5px;
`;

export const AlcoholStreakValue = styled.Text`
  font-size: 28px;
  font-weight: 900;
  color: ${({ theme }) => theme.colors.text};
  margin-vertical: 4px;
`;

export const AlcoholStreakUnit = styled.Text`
  font-size: 13px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

export const AlcoholStreakSub = styled.Text`
  font-size: 11px;
  color: ${({ theme }) => theme.colors.textMuted};
`;

export const AlcoholPctsCol = styled.View`
  flex: 1;
  gap: 10px;
  justify-content: center;
`;

export const AlcoholBarGroup = styled.View`
  gap: 4px;
`;

export const AlcoholBarHeader = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`;

export const AlcoholBarLabel = styled.Text`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-weight: 600;
`;

export const AlcoholBarValue = styled.Text`
  font-size: 13px;
  color: ${({ theme }) => theme.colors.text};
  font-weight: 800;
`;

export const AlcoholBarHint = styled.Text`
  font-size: 10px;
  color: ${({ theme }) => theme.colors.textMuted};
`;

export const DailyRow = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding-vertical: 10px;
  border-bottom-width: 1px;
  border-bottom-color: ${({ theme }) => theme.colors.border};
`;

export const DailyLeft = styled.View`
  gap: 4px;
`;

export const DailyDate = styled.Text`
  font-size: 13px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
`;

export const DailyBadges = styled.View`
  flex-direction: row;
  gap: 4px;
`;

export const DailyRight = styled.View`
  align-items: flex-end;
`;

export const DailySub = styled.Text`
  font-size: 11px;
  color: ${({ theme }) => theme.colors.textMuted};
`;

export const DailyBalance = styled.Text<{ $color: string }>`
  font-size: 14px;
  font-weight: 800;
  margin-top: 2px;
  color: ${({ $color }) => $color};
`;
