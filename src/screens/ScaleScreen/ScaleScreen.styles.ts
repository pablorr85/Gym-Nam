import { styled } from 'styled-components/native';

export const HeroCard = styled.View`
  background-color: ${({ theme }) => theme.colors.card};
  border-radius: 20px;
  padding: 18px;
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.scale};
  margin-bottom: 14px;
`;

export const HeroTopRow = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: flex-start;
  gap: 10px;
`;

export const HeroLabel = styled.Text`
  font-size: 11px;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.scale};
  letter-spacing: 0.8px;
`;

export const HeroValue = styled.Text`
  font-size: 34px;
  font-weight: 900;
  color: ${({ theme }) => theme.colors.text};
  margin-vertical: 3px;
  letter-spacing: -0.6px;
`;

export const HeroSubtitle = styled.Text`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 16px;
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

export const HeroBmrRow = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  border-top-width: 1px;
  border-top-color: ${({ theme }) => theme.colors.border};
  padding-top: 10px;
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
  border-radius: 8px;
`;

export const HeroBmrBadgeText = styled.Text`
  font-size: 11px;
  font-weight: 800;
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
  padding: 14px;
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.border};
  margin-bottom: 10px;
`;

export const HistoryTopRow = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
`;

export const HistoryWeight = styled.Text`
  font-size: 20px;
  font-weight: 900;
  color: ${({ theme }) => theme.colors.text};
`;

export const HistoryDate = styled.Text`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textMuted};
  margin-top: 2px;
`;

export const DiffBadge = styled.View<{ $bg: string }>`
  padding-horizontal: 10px;
  padding-vertical: 4px;
  border-radius: 8px;
  background-color: ${({ $bg }) => $bg};
`;

export const DiffBadgeText = styled.Text<{ $color: string }>`
  font-size: 12px;
  font-weight: 800;
  color: ${({ $color }) => $color};
`;

export const HistoryMetricsGrid = styled.View`
  flex-direction: row;
  flex-wrap: wrap;
  gap: 8px;
  padding-top: 6px;
  border-top-width: 1px;
  border-top-color: ${({ theme }) => theme.colors.border};
`;

export const MetricPill = styled.View`
  background-color: ${({ theme }) => theme.colors.background};
  border-radius: 8px;
  padding-horizontal: 9px;
  padding-vertical: 5px;
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.border};
`;

export const MetricPillText = styled.Text`
  font-size: 11px;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

export const HistoryNotesText = styled.Text`
  font-size: 11px;
  color: ${({ theme }) => theme.colors.textMuted};
  font-style: italic;
  margin-top: 8px;
`;

export const SchemaBox = styled.View`
  margin-top: 12px;
  background-color: ${({ theme }) => theme.colors.background};
  border-radius: 10px;
  padding: 12px;
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.border};
  width: 100%;
`;

export const SchemaTitle = styled.Text`
  font-size: 11px;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.scale};
  text-transform: uppercase;
  margin-bottom: 4px;
`;

export const SchemaCols = styled.Text`
  font-size: 11px;
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 17px;
`;
