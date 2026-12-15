import { styled } from 'styled-components/native';

export const FieldLabel = styled.Text`
  font-size: 11px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.textSecondary};
  text-transform: uppercase;
  margin-bottom: 6px;
  letter-spacing: 0.4px;
`;

export const StyledInput = styled.TextInput`
  background-color: ${({ theme }) => theme.colors.background};
  border-radius: 12px;
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.border};
  padding-horizontal: 14px;
  padding-vertical: 10px;
  color: ${({ theme }) => theme.colors.text};
  font-size: 14px;
  font-weight: 600;
`;

export const HelperText = styled.Text`
  font-size: 11px;
  color: ${({ theme }) => theme.colors.textMuted};
  margin-top: 6px;
  line-height: 16px;
`;

export const PrimaryButton = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background-color: ${({ theme }) => theme.colors.primary};
  border-radius: 12px;
  padding-vertical: 13px;
  margin-top: 14px;
`;

export const PrimaryButtonText = styled.Text`
  font-size: 14px;
  font-weight: 800;
  color: #000000;
`;

export const SecondaryButton = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background-color: ${({ theme }) => theme.colors.primaryBg};
  border-width: 1px;
  border-color: rgba(16, 185, 129, 0.35);
  border-radius: 12px;
  padding-vertical: 12px;
  margin-top: 12px;
`;

export const SecondaryButtonText = styled.Text`
  font-size: 14px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.primary};
`;

export const ErrorBox = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 8px;
  background-color: ${({ theme }) => theme.colors.surplusBg};
  border-radius: 10px;
  padding: 10px;
  margin-top: 10px;
  border-width: 1px;
  border-color: rgba(245, 158, 11, 0.35);
`;

export const ErrorText = styled.Text`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.surplus};
  flex: 1;
  line-height: 16px;
`;

export const SyncStatsGrid = styled.View`
  flex-direction: row;
  gap: 8px;
  margin-top: 14px;
  padding-top: 12px;
  border-top-width: 1px;
  border-top-color: ${({ theme }) => theme.colors.border};
`;

export const SyncStatItem = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.background};
  border-radius: 10px;
  padding: 10px;
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.border};
`;

export const SyncStatLabel = styled.Text`
  font-size: 10px;
  color: ${({ theme }) => theme.colors.textMuted};
  font-weight: 700;
  text-transform: uppercase;
`;

export const SyncStatValue = styled.Text<{ $color?: string }>`
  font-size: 13px;
  font-weight: 800;
  color: ${({ $color, theme }) => $color ?? theme.colors.text};
  margin-top: 4px;
`;

export const BmrStatusBox = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  background-color: ${({ theme }) => theme.colors.scaleBg};
  border-radius: 12px;
  padding: 12px;
  border-width: 1px;
  border-color: rgba(168, 85, 247, 0.35);
  margin-bottom: 14px;
`;

export const BmrStatusWrap = styled.View`
  flex: 1;
`;

export const BmrStatusLabel = styled.Text`
  font-size: 10px;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.scale};
  letter-spacing: 0.6px;
`;

export const BmrStatusValue = styled.Text`
  font-size: 22px;
  font-weight: 900;
  color: ${({ theme }) => theme.colors.text};
  margin-vertical: 2px;
`;

export const BmrStatusNote = styled.Text`
  font-size: 11px;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

export const FormRow = styled.View`
  flex-direction: row;
  gap: 10px;
`;

export const HalfCol = styled.View`
  flex: 1;
`;

export const FormulaLine = styled.Text`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 20px;
`;

export const DangerButton = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding-vertical: 12px;
  border-radius: 12px;
  background-color: ${({ theme }) => theme.colors.dangerBg};
  border-width: 1px;
  border-color: rgba(239, 68, 68, 0.3);
`;

export const DangerButtonText = styled.Text`
  font-size: 12px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.danger};
`;
