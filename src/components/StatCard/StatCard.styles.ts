import { styled } from 'styled-components/native';

export const CardContainer = styled.View`
  background-color: ${({ theme }) => theme.colors.card};
  border-radius: 16px;
  padding: 15px;
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.border};
  flex: 1;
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
  margin-bottom: 10px;
`;

export const CardTitle = styled.Text`
  font-size: 12px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.textSecondary};
  flex: 1;
  margin-right: 6px;
`;

export const IconWrapper = styled.View<{ $bg: string }>`
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background-color: ${({ $bg }) => $bg};
  justify-content: center;
  align-items: center;
`;

export const ValueText = styled.Text<{ $color: string }>`
  font-size: 22px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  letter-spacing: -0.5px;
  font-variant: tabular-nums;
`;

export const SubtitleText = styled.Text`
  font-size: 11px;
  color: ${({ theme }) => theme.colors.textMuted};
  margin-top: 3px;
`;
