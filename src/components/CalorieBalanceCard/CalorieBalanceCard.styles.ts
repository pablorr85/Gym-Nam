import { styled } from 'styled-components/native';

export const Container = styled.View`
  background-color: ${({ theme }) => theme.colors.card};
  border-radius: 20px;
  padding: 18px;
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.border};
  margin-bottom: 14px;
`;

export const TopRow = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
`;

export const StatusBadge = styled.View<{ $bg: string }>`
  flex-direction: row;
  align-items: center;
  gap: 6px;
  padding-horizontal: 11px;
  padding-vertical: 5px;
  border-radius: 20px;
  background-color: ${({ $bg }) => $bg};
`;

export const StatusBadgeText = styled.Text<{ $color: string }>`
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.7px;
  color: ${({ $color }) => $color};
`;

export const PeriodCaption = styled.Text`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textMuted};
  font-weight: 600;
`;

export const MainNumberRow = styled.View`
  flex-direction: row;
  align-items: baseline;
  gap: 8px;
`;

export const NetAmount = styled.Text<{ $color: string }>`
  font-size: 40px;
  font-weight: 900;
  letter-spacing: -1px;
  color: ${({ $color }) => $color};
`;

export const NetUnit = styled.Text`
  font-size: 15px;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-weight: 600;
`;

export const SecondaryRow = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  background-color: ${({ theme }) => theme.colors.background};
  border-radius: 10px;
  padding-horizontal: 12px;
  padding-vertical: 8px;
  margin-top: 8px;
  margin-bottom: 14px;
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.border};
`;

export const SecondaryLabel = styled.Text`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-weight: 600;
`;

export const SecondaryValue = styled.Text<{ $color: string }>`
  font-size: 14px;
  font-weight: 800;
  color: ${({ $color }) => $color};
`;

export const ProgressSection = styled.View`
  margin-bottom: 14px;
`;

export const ProgressTrack = styled.View`
  height: 10px;
  background-color: ${({ theme }) => theme.colors.border};
  border-radius: 5px;
  overflow: hidden;
`;

export const ProgressFill = styled.View<{ $widthPct: number; $color: string }>`
  height: 100%;
  border-radius: 5px;
  width: ${({ $widthPct }) => `${$widthPct}%`};
  background-color: ${({ $color }) => $color};
`;

export const ProgressLabels = styled.View`
  flex-direction: row;
  justify-content: space-between;
  margin-top: 6px;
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
  background-color: ${({ theme }) => theme.colors.background};
  border-radius: 12px;
  padding: 12px;
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.border};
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
`;

export const Token = styled.Text<{ $color: string; $heavy?: boolean }>`
  color: ${({ $color }) => $color};
  font-weight: ${({ $heavy }) => ($heavy ? '800' : '700')};
`;
