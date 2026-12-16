import { styled } from 'styled-components/native';

export const Container = styled.View`
  background-color: ${({ theme }) => theme.colors.card};
  border-radius: 16px;
  padding: 16px;
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.border};
  margin-bottom: 14px;
  shadow-color: #1c1917;
  shadow-offset: 0px 2px;
  shadow-opacity: 0.04;
  shadow-radius: 8px;
  elevation: 1;
`;

export const HeaderRow = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
`;

export const Title = styled.Text`
  font-size: 13px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
`;

export const Subtitle = styled.Text`
  font-size: 11px;
  color: ${({ theme }) => theme.colors.textMuted};
  font-weight: 500;
`;

export const BarTrack = styled.View`
  flex-direction: row;
  height: 8px;
  border-radius: 999px;
  overflow: hidden;
  background-color: ${({ theme }) => theme.colors.surfaceInset};
  gap: 2px;
  margin-bottom: 12px;
`;

export const BarSegment = styled.View<{ $flex: number; $color: string }>`
  flex: ${({ $flex }) => $flex};
  height: 100%;
  border-radius: 3px;
  background-color: ${({ $color }) => $color};
`;

export const LegendRow = styled.View`
  flex-direction: row;
  gap: 8px;
`;

export const LegendCard = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.surfaceInset};
  border-radius: 10px;
  padding: 10px;
`;

export const LegendHeader = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 5px;
  margin-bottom: 4px;
`;

export const Dot = styled.View<{ $color: string }>`
  width: 8px;
  height: 8px;
  border-radius: 4px;
  background-color: ${({ $color }) => $color};
`;

export const LegendLabel = styled.Text`
  font-size: 11px;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-weight: 600;
`;

export const LegendGrams = styled.Text`
  font-size: 17px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  font-variant: tabular-nums;
`;

export const LegendPct = styled.Text<{ $color: string }>`
  font-size: 11px;
  font-weight: 600;
  margin-top: 2px;
  color: ${({ $color }) => $color};
`;
