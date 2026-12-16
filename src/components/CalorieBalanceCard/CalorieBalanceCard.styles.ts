import { styled } from 'styled-components/native';

export const Container = styled.View`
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

export const TopRow = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
`;

export const StatusBadge = styled.View<{ $bg: string }>`
  flex-direction: row;
  align-items: center;
  gap: 5px;
  padding-horizontal: 10px;
  padding-vertical: 4px;
  border-radius: 999px;
  background-color: ${({ $bg }) => $bg};
`;

export const StatusBadgeText = styled.Text<{ $color: string }>`
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.4px;
  color: ${({ $color }) => $color};
`;

export const PeriodCaption = styled.Text`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textMuted};
  font-weight: 500;
`;

export const MainNumberRow = styled.View`
  flex-direction: row;
  align-items: baseline;
  gap: 8px;
`;

export const NetAmount = styled.Text<{ $color: string }>`
  font-size: 42px;
  font-weight: 800;
  letter-spacing: -1.2px;
  color: ${({ $color }) => $color};
  font-variant: tabular-nums;
`;

export const NetUnit = styled.Text`
  font-size: 14px;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-weight: 500;
`;

export const SecondaryRow = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  background-color: ${({ theme }) => theme.colors.surfaceInset};
  border-radius: 10px;
  padding-horizontal: 12px;
  padding-vertical: 9px;
  margin-top: 10px;
  margin-bottom: 14px;
`;

export const SecondaryLabel = styled.Text`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-weight: 500;
`;

export const SecondaryValue = styled.Text<{ $color: string }>`
  font-size: 14px;
  font-weight: 700;
  color: ${({ $color }) => $color};
  font-variant: tabular-nums;
`;

export const ProgressSection = styled.View`
  margin-bottom: 14px;
`;

export const ProgressTrack = styled.View`
  height: 7px;
  background-color: ${({ theme }) => theme.colors.surfaceInset};
  border-radius: 999px;
  overflow: hidden;
`;

export const ProgressFill = styled.View<{ $widthPct: number; $color: string }>`
  height: 100%;
  border-radius: 999px;
  width: ${({ $widthPct }) => `${$widthPct}%`};
  background-color: ${({ $color }) => $color};
`;

export const ProgressLabels = styled.View`
  flex-direction: row;
  justify-content: space-between;
  margin-top: 7px;
`;

export const ProgressLabel = styled.Text`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

export const Bold = styled.Text`
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
`;

export const EquationCard = styled.View`
  background-color: ${({ theme }) => theme.colors.surfaceInset};
  border-radius: 12px;
  padding: 12px;
`;

export const EquationTitle = styled.Text`
  font-size: 10px;
  color: ${({ theme }) => theme.colors.textMuted};
  text-transform: uppercase;
  font-weight: 700;
  margin-bottom: 4px;
  letter-spacing: 0.5px;
`;

export const EquationText = styled.Text`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-weight: 500;
  line-height: 18px;
  font-variant: tabular-nums;
`;

export const Token = styled.Text<{ $color: string; $heavy?: boolean }>`
  color: ${({ $color }) => $color};
  font-weight: ${({ $heavy }) => ($heavy ? '800' : '600')};
`;
