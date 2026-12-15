import { styled } from 'styled-components/native';

export const GoalBadge = styled.View`
  background-color: ${({ theme }) => theme.colors.stepsBg};
  padding-horizontal: 10px;
  padding-vertical: 5px;
  border-radius: 10px;
`;

export const GoalBadgeText = styled.Text`
  font-size: 12px;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.steps};
`;

export const StepsHeroRow = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 12px;
`;

export const StepsBigValue = styled.Text`
  font-size: 30px;
  font-weight: 900;
  color: ${({ theme }) => theme.colors.steps};
  letter-spacing: -0.5px;
`;

export const StepsBigLabel = styled.Text`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

export const StepsRightStats = styled.View`
  align-items: flex-end;
  gap: 3px;
`;

export const StepsMetaLine = styled.Text`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

export const MuscleRow = styled.View`
  margin-bottom: 11px;
`;

export const MuscleHeader = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 5px;
`;

export const MuscleName = styled.Text`
  font-size: 13px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
`;

export const MuscleMetrics = styled.Text`
  font-size: 11px;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

export const ChipsScroll = styled.ScrollView.attrs({
  horizontal: true,
  showsHorizontalScrollIndicator: false,
  contentContainerStyle: { gap: 8 },
})`
  margin-bottom: 12px;
`;

export const ExerciseChip = styled.TouchableOpacity<{ $active: boolean }>`
  background-color: ${({ $active, theme }) =>
    $active ? theme.colors.gym : theme.colors.background};
  border-radius: 10px;
  padding-horizontal: 12px;
  padding-vertical: 7px;
  border-width: 1px;
  border-color: ${({ $active, theme }) => ($active ? theme.colors.gym : theme.colors.border)};
`;

export const ExerciseChipText = styled.Text<{ $active: boolean }>`
  font-size: 12px;
  font-weight: ${({ $active }) => ($active ? '800' : '700')};
  color: ${({ $active, theme }) => ($active ? '#000000' : theme.colors.textSecondary)};
`;

export const SelectedExBox = styled.View`
  background-color: ${({ theme }) => theme.colors.background};
  border-radius: 14px;
  padding: 12px;
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.border};
`;

export const SelectedExHeader = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 10px;
`;

export const SelectedExTitleWrap = styled.View`
  flex: 1;
`;

export const SelectedExTitle = styled.Text`
  font-size: 15px;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.text};
`;

export const SelectedExMeta = styled.Text`
  font-size: 11px;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-top: 2px;
`;

export const DeltaBadge = styled.View<{ $bg: string }>`
  padding-horizontal: 8px;
  padding-vertical: 4px;
  border-radius: 8px;
  background-color: ${({ $bg }) => $bg};
`;

export const DeltaBadgeText = styled.Text<{ $color: string }>`
  font-size: 11px;
  font-weight: 800;
  color: ${({ $color }) => $color};
`;

export const ExMetricsRow = styled.View`
  flex-direction: row;
  gap: 8px;
  margin-bottom: 12px;
`;

export const ExMetricCell = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.card};
  border-radius: 10px;
  padding: 9px;
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.border};
`;

export const ExMetricLabel = styled.Text`
  font-size: 10px;
  color: ${({ theme }) => theme.colors.textMuted};
  font-weight: 700;
  text-transform: uppercase;
`;

export const ExMetricVal = styled.Text<{ $color?: string }>`
  font-size: 15px;
  font-weight: 800;
  color: ${({ $color, theme }) => $color ?? theme.colors.text};
  margin-top: 2px;
`;

export const RmChart = styled.View`
  flex-direction: row;
  align-items: flex-end;
  justify-content: space-between;
  height: 96px;
  gap: 4px;
  padding-top: 6px;
`;

export const RmBarCol = styled.View`
  flex: 1;
  align-items: center;
  height: 100%;
  justify-content: flex-end;
`;

export const RmBarTop = styled.Text`
  font-size: 9px;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-weight: 700;
  margin-bottom: 3px;
`;

export const RmBarTrack = styled.View`
  flex: 1;
  width: 62%;
  justify-content: flex-end;
`;

export const RmBarFill = styled.View<{ $heightPct: number }>`
  width: 100%;
  height: ${({ $heightPct }) => `${$heightPct}%`};
  background-color: ${({ theme }) => theme.colors.primary};
  border-radius: 4px;
  min-height: 6px;
`;

export const RmBarDate = styled.Text`
  font-size: 9px;
  color: ${({ theme }) => theme.colors.textMuted};
  margin-top: 4px;
`;

export const SessionCard = styled.View`
  background-color: ${({ theme }) => theme.colors.card};
  border-radius: 16px;
  padding: 14px;
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.border};
  margin-bottom: 10px;
`;

export const SessionTopRow = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 8px;
`;

export const SessionBadgeRow = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 6px;
`;

export const SessionDate = styled.Text`
  font-size: 14px;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.text};
`;

export const SessionSub = styled.Text`
  font-size: 11px;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-top: 3px;
`;

export const KcalBadge = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 4px;
  background-color: ${({ theme }) => theme.colors.gymBg};
  padding-horizontal: 8px;
  padding-vertical: 4px;
  border-radius: 8px;
`;

export const KcalBadgeText = styled.Text`
  font-size: 12px;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.gym};
`;

export const ExercisesList = styled.View`
  gap: 3px;
  padding-top: 6px;
  border-top-width: 1px;
  border-top-color: ${({ theme }) => theme.colors.border};
`;

export const ExerciseLine = styled.Text`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 18px;
`;
