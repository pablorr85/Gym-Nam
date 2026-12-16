import { styled } from 'styled-components/native';

export const HeroCard = styled.View`
  background-color: ${({ theme }) => theme.colors.card};
  border-radius: 18px;
  padding: 20px;
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.border};
  margin-bottom: 14px;
  shadow-color: #1c1917;
  shadow-offset: 0px 2px;
  shadow-opacity: 0.05;
  shadow-radius: 10px;
  elevation: 2;
`;

export const HeroTopRow = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: flex-start;
  gap: 10px;
`;

export const HeroLabel = styled.Text`
  font-size: 11px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.scale};
  letter-spacing: 0.6px;
`;

export const HeroValue = styled.Text`
  font-size: 36px;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.text};
  margin-vertical: 3px;
  letter-spacing: -0.8px;
  font-variant: tabular-nums;
`;

export const HeroSubtitle = styled.Text`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textMuted};
  line-height: 16px;
`;

export const DeltaPill = styled.View<{ $bg: string }>`
  flex-direction: row;
  align-items: center;
  gap: 4px;
  padding-horizontal: 10px;
  padding-vertical: 5px;
  border-radius: 999px;
  background-color: ${({ $bg }) => $bg};
`;

export const DeltaPillText = styled.Text<{ $color: string }>`
  font-size: 12px;
  font-weight: 700;
  color: ${({ $color }) => $color};
  font-variant: tabular-nums;
`;

export const HeroBmrRow = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  border-top-width: 1px;
  border-top-color: ${({ theme }) => theme.colors.border};
  padding-top: 12px;
  margin-top: 12px;
`;

export const HeroBmrText = styled.Text`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

export const HeroBmrBadge = styled.View`
  background-color: ${({ theme }) => theme.colors.scaleBg};
  padding-horizontal: 9px;
  padding-vertical: 4px;
  border-radius: 999px;
`;

export const HeroBmrBadgeText = styled.Text`
  font-size: 11px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.scale};
`;

export const StatsGrid = styled.View`
  margin-bottom: 4px;
`;

export const MiniChartContainer = styled.View`
  flex-direction: row;
  align-items: flex-end;
  justify-content: space-between;
  height: 112px;
  background-color: ${({ theme }) => theme.colors.surfaceInset};
  border-radius: 12px;
  padding-horizontal: 8px;
  padding-top: 10px;
  padding-bottom: 8px;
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
  font-weight: 600;
  margin-bottom: 3px;
  font-variant: tabular-nums;
`;

export const MiniBarTrack = styled.View`
  flex: 1;
  width: 60%;
  justify-content: flex-end;
  align-items: center;
`;

export const MiniBarFill = styled.View<{ $heightPct: number }>`
  width: 100%;
  height: ${({ $heightPct }) => `${$heightPct}%`};
  background-color: ${({ theme }) => theme.colors.scale};
  border-radius: 4px;
  min-height: 6px;
`;

export const MiniBarDate = styled.Text`
  font-size: 9px;
  color: ${({ theme }) => theme.colors.textMuted};
  margin-top: 4px;
`;

export const ScaleHistoryCard = styled.View`
  background-color: ${({ theme }) => theme.colors.card};
  border-radius: 16px;
  padding: 15px;
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.border};
  margin-bottom: 10px;
  shadow-color: #1c1917;
  shadow-offset: 0px 2px;
  shadow-opacity: 0.03;
  shadow-radius: 6px;
  elevation: 1;
`;

export const HistoryTopRow = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
`;

export const HistoryWeight = styled.Text`
  font-size: 20px;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.text};
  font-variant: tabular-nums;
`;

export const HistoryDate = styled.Text`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textMuted};
  margin-top: 2px;
`;

export const DiffBadge = styled.View<{ $bg: string }>`
  padding-horizontal: 10px;
  padding-vertical: 4px;
  border-radius: 999px;
  background-color: ${({ $bg }) => $bg};
`;

export const DiffBadgeText = styled.Text<{ $color: string }>`
  font-size: 12px;
  font-weight: 700;
  color: ${({ $color }) => $color};
  font-variant: tabular-nums;
`;

export const HistoryMetricsGrid = styled.View`
  flex-direction: row;
  flex-wrap: wrap;
  gap: 6px;
  padding-top: 8px;
  border-top-width: 1px;
  border-top-color: ${({ theme }) => theme.colors.border};
`;

export const MetricPill = styled.View`
  background-color: ${({ theme }) => theme.colors.surfaceInset};
  border-radius: 8px;
  padding-horizontal: 9px;
  padding-vertical: 5px;
`;

export const MetricPillText = styled.Text`
  font-size: 11px;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-variant: tabular-nums;
`;

export const HistoryNotesText = styled.Text`
  font-size: 11px;
  color: ${({ theme }) => theme.colors.textMuted};
  font-style: italic;
  margin-top: 8px;
`;

export const SchemaBox = styled.View`
  margin-top: 12px;
  background-color: ${({ theme }) => theme.colors.surfaceInset};
  border-radius: 10px;
  padding: 12px;
  width: 100%;
`;

export const SchemaTitle = styled.Text`
  font-size: 11px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.scale};
  text-transform: uppercase;
  margin-bottom: 4px;
`;

export const SchemaCols = styled.Text`
  font-size: 11px;
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 17px;
`;
