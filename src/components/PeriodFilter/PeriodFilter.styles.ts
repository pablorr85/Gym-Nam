import { styled } from 'styled-components/native';

export const Wrapper = styled.View`
  margin-bottom: 14px;
  gap: 8px;
`;

export const PillsBar = styled.View`
  flex-direction: row;
  background-color: ${({ theme }) => theme.colors.card};
  border-radius: 14px;
  padding: 4px;
  gap: 3px;
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.border};
`;

export const PillButton = styled.TouchableOpacity<{ $active: boolean; $accent: string }>`
  flex: 1;
  padding-vertical: 8px;
  padding-horizontal: 4px;
  border-radius: 10px;
  align-items: center;
  justify-content: center;
  border-width: 1px;
  border-color: ${({ $active, $accent }) => ($active ? $accent : 'transparent')};
  background-color: ${({ $active, $accent }) => ($active ? $accent : 'transparent')};
`;

export const PillText = styled.Text<{ $active: boolean }>`
  font-size: 11px;
  font-weight: ${({ $active }) => ($active ? '800' : '700')};
  color: ${({ $active, theme }) => ($active ? '#000000' : theme.colors.textSecondary)};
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
  background-color: ${({ theme }) => theme.colors.background};
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.border};
  justify-content: center;
  align-items: center;
  opacity: ${({ $disabled }) => ($disabled ? 0.45 : 1)};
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
  font-weight: 800;
  letter-spacing: 0.7px;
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
  font-weight: 800;
  color: ${({ theme }) => theme.colors.text};
  margin-top: 1px;
`;
