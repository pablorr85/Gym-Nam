import { styled } from 'styled-components/native';

export const GoalBadge = styled.View`
  background-color: ${({ theme }) => theme.colors.stepsBg};
  padding-horizontal: 10px;
  padding-vertical: 4px;
  border-radius: 999px;
`;

export const GoalBadgeText = styled.Text`
  font-size: 11px;
  font-weight: 700;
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
  font-weight: 800;
  color: ${({ theme }) => theme.colors.text};
  letter-spacing: -0.6px;
  font-variant: tabular-nums;
`;

export const StepsBigLabel = styled.Text`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textMuted};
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
  margin-bottom: 12px;
`;

export const MuscleHeader = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 5px;
`;

export const MuscleName = styled.Text`
  font-size: 13px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
`;

export const MuscleMetrics = styled.Text`
  font-size: 11px;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-variant: tabular-nums;
`;

export const ChipsScroll = styled.ScrollView.attrs({
  horizontal: true,
  showsHorizontalScrollIndicator: false,
  contentContainerStyle: { gap: 6 },
})`
  margin-bottom: 12px;
`;

export const ExerciseChip = styled.TouchableOpacity<{ $active: boolean }>`
  background-color: ${({ $active, theme }) =>
    $active ? theme.colors.inkStrong : theme.colors.surfaceInset};
  border-radius: 999px;
  padding-horizontal: 12px;
  padding-vertical: 7px;
`;

export const ExerciseChipText = styled.Text<{ $active: boolean }>`
  font-size: 12px;
  font-weight: ${({ $active }) => ($active ? '700' : '500')};
  color: ${({ $active, theme }) =>
    $active ? theme.colors.inkInverse : theme.colors.textSecondary};
`;

export const SelectedExBox = styled.View`
  background-color: ${({ theme }) => theme.colors.surfaceInset};
  border-radius: 14px;
  padding: 14px;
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
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
`;

export const SelectedExMeta = styled.Text`
  font-size: 11px;
  color: ${({ theme }) => theme.colors.textMuted};
  margin-top: 2px;
`;

export const DeltaBadge = styled.View<{ $bg: string }>`
  padding-horizontal: 8px;
  padding-vertical: 4px;
  border-radius: 999px;
  background-color: ${({ $bg }) => $bg};
`;

export const DeltaBadgeText = styled.Text<{ $color: string }>`
  font-size: 11px;
  font-weight: 700;
  color: ${({ $color }) => $color};
  font-variant: tabular-nums;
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
  padding: 10px;
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.border};
`;

export const ExMetricLabel = styled.Text`
  font-size: 10px;
  color: ${({ theme }) => theme.colors.textMuted};
  font-weight: 600;
  text-transform: uppercase;
`;

export const ExMetricVal = styled.Text<{ $color?: string }>`
  font-size: 15px;
  font-weight: 700;
  color: ${({ $color, theme }) => $color ?? theme.colors.text};
  margin-top: 2px;
  font-variant: tabular-nums;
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
  font-weight: 600;
  margin-bottom: 3px;
  font-variant: tabular-nums;
`;

export const RmBarTrack = styled.View`
  flex: 1;
  width: 58%;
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
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  font-variant: tabular-nums;
`;

export const SessionSub = styled.Text`
  font-size: 11px;
  color: ${({ theme }) => theme.colors.textMuted};
  margin-top: 3px;
`;

export const KcalBadge = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 4px;
  background-color: ${({ theme }) => theme.colors.gymBg};
  padding-horizontal: 8px;
  padding-vertical: 4px;
  border-radius: 999px;
`;

export const KcalBadgeText = styled.Text`
  font-size: 11px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.gym};
  font-variant: tabular-nums;
`;

export const ExercisesList = styled.View`
  gap: 3px;
  padding-top: 8px;
  border-top-width: 1px;
  border-top-color: ${({ theme }) => theme.colors.border};
`;

export const ExerciseLine = styled.Text`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 18px;
`;
