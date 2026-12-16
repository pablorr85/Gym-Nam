import { styled } from 'styled-components/native';

export const Wrapper = styled.View`
  margin-bottom: 14px;
  gap: 8px;
`;

export const PillsBar = styled.View`
  flex-direction: row;
  background-color: ${({ theme }) => theme.colors.surfaceInset};
  border-radius: 12px;
  padding: 3px;
  gap: 2px;
`;

export const PillButton = styled.TouchableOpacity<{ $active: boolean; $accent: string }>`
  flex: 1;
  padding-vertical: 7px;
  padding-horizontal: 4px;
  border-radius: 9px;
  align-items: center;
  justify-content: center;
  background-color: ${({ $active, theme }) => ($active ? theme.colors.card : 'transparent')};
  shadow-color: #1c1917;
  shadow-offset: 0px 1px;
  shadow-opacity: ${({ $active }) => ($active ? 0.08 : 0)};
  shadow-radius: 3px;
  elevation: ${({ $active }) => ($active ? 1 : 0)};
`;

export const PillText = styled.Text<{ $active: boolean }>`
  font-size: 12px;
  font-weight: ${({ $active }) => ($active ? '700' : '500')};
  color: ${({ $active, theme }) => ($active ? theme.colors.text : theme.colors.textSecondary)};
`;

export const DayNavBar = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  background-color: ${({ theme }) => theme.colors.card};
  border-radius: 14px;
  padding-horizontal: 8px;
  padding-vertical: 8px;
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.border};
  gap: 8px;
`;

export const NavButton = styled.TouchableOpacity<{ $disabled?: boolean }>`
  width: 34px;
  height: 34px;
  border-radius: 10px;
  background-color: ${({ theme }) => theme.colors.surfaceInset};
  justify-content: center;
  align-items: center;
  opacity: ${({ $disabled }) => ($disabled ? 0.35 : 1)};
`;

export const DayCenter = styled.TouchableOpacity`
  flex: 1;
  align-items: center;
`;

export const DayTopLine = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 6px;
`;

export const DayBadge = styled.Text<{ $accent: string }>`
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.6px;
  color: ${({ $accent }) => $accent};
`;

export const JumpTodayChip = styled.View<{ $accent: string }>`
  border-width: 1px;
  border-color: ${({ $accent }) => $accent};
  border-radius: 6px;
  padding-horizontal: 6px;
  padding-vertical: 1px;
`;

export const JumpTodayText = styled.Text<{ $accent: string }>`
  font-size: 9px;
  font-weight: 700;
  color: ${({ $accent }) => $accent};
`;

export const DayLabel = styled.Text`
  font-size: 14px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  margin-top: 1px;
`;
