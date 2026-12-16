import { styled } from 'styled-components/native';

export const CompareRow = styled.View`
  flex-direction: row;
  gap: 10px;
`;

export const CompareCol = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.surfaceInset};
  border-radius: 12px;
  padding: 12px;
`;

export const CompareColHeader = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 5px;
  margin-bottom: 6px;
`;

export const CompareColTitle = styled.Text<{ $color: string }>`
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  color: ${({ $color }) => $color};
`;

export const CompareKcal = styled.Text`
  font-size: 20px;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 4px;
  font-variant: tabular-nums;
`;

export const CompareSub = styled.Text`
  font-size: 11px;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-top: 2px;
`;

export const CompareBalancePill = styled.View<{ $bg: string }>`
  align-self: flex-start;
  padding-horizontal: 8px;
  padding-vertical: 4px;
  border-radius: 999px;
  margin-top: 8px;
  background-color: ${({ $bg }) => $bg};
`;

export const CompareBalanceText = styled.Text<{ $color: string }>`
  font-size: 11px;
  font-weight: 700;
  color: ${({ $color }) => $color};
  font-variant: tabular-nums;
`;

export const InsightBox = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 8px;
  background-color: ${({ theme }) => theme.colors.nutritionBg};
  border-radius: 10px;
  padding: 10px;
  margin-top: 10px;
`;

export const InsightText = styled.Text`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textSecondary};
  flex: 1;
  line-height: 17px;
`;

export const DayCard = styled.View`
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

export const DayTopRow = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 8px;
`;

export const DayLeft = styled.View`
  flex: 1;
`;

export const DayTitleRow = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
`;

export const DayDate = styled.Text`
  font-size: 14px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  font-variant: tabular-nums;
`;

export const DayMacros = styled.Text`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-top: 4px;
`;

export const DayRightCol = styled.View`
  align-items: flex-end;
`;

export const DayCalories = styled.Text`
  font-size: 15px;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.text};
  font-variant: tabular-nums;
`;

export const DayBalance = styled.Text<{ $color: string }>`
  font-size: 11px;
  font-weight: 700;
  margin-top: 2px;
  color: ${({ $color }) => $color};
  font-variant: tabular-nums;
`;

export const MealsList = styled.View`
  border-top-width: 1px;
  border-top-color: ${({ theme }) => theme.colors.border};
  padding-top: 8px;
  gap: 6px;
`;

export const MealRow = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: flex-start;
  gap: 8px;
`;

export const MealLeft = styled.View`
  flex: 1;
`;

export const MealMoment = styled.Text`
  font-size: 11px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.textSecondary};
  text-transform: uppercase;
`;

export const MealDesc = styled.Text`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textMuted};
  margin-top: 1px;
`;

export const MealKcal = styled.Text`
  font-size: 12px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  font-variant: tabular-nums;
`;
