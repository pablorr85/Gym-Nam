import { styled } from 'styled-components/native';

export const CardContainer = styled.View`
  background-color: ${({ theme }) => theme.colors.card};
  border-radius: 16px;
  padding: 16px;
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.border};
  flex: 1;
`;

export const HeaderRow = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
`;

export const CardTitle = styled.Text`
  font-size: 12px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.textSecondary};
  text-transform: uppercase;
  letter-spacing: 0.5px;
  flex: 1;
  margin-right: 6px;
`;

export const IconWrapper = styled.View<{ $bg: string }>`
  width: 32px;
  height: 32px;
  border-radius: 10px;
  background-color: ${({ $bg }) => $bg};
  justify-content: center;
  align-items: center;
`;

export const ValueText = styled.Text<{ $color: string }>`
  font-size: 22px;
  font-weight: 800;
  color: ${({ $color }) => $color};
  letter-spacing: -0.5px;
`;

export const SubtitleText = styled.Text`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textMuted};
  margin-top: 4px;
`;
