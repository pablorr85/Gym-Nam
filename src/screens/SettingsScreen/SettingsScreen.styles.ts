import { styled } from 'styled-components/native';

export const FieldLabel = styled.Text`
  font-size: 11px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-bottom: 6px;
`;

export const StyledInput = styled.TextInput`
  background-color: ${({ theme }) => theme.colors.surfaceInset};
  border-radius: 12px;
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.border};
  padding-horizontal: 14px;
  padding-vertical: 11px;
  color: ${({ theme }) => theme.colors.text};
  font-size: 14px;
  font-weight: 500;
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
  background-color: ${({ theme }) => theme.colors.inkStrong};
  border-radius: 12px;
  padding-vertical: 13px;
  margin-top: 14px;
`;

export const PrimaryButtonText = styled.Text`
  font-size: 14px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.inkInverse};
`;

export const SecondaryButton = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background-color: ${({ theme }) => theme.colors.primaryBg};
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.border};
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
  border-color: ${({ theme }) => theme.colors.border};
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
  background-color: ${({ theme }) => theme.colors.surfaceInset};
  border-radius: 10px;
  padding: 10px;
`;

export const SyncStatLabel = styled.Text`
  font-size: 10px;
  color: ${({ theme }) => theme.colors.textMuted};
  font-weight: 600;
  text-transform: uppercase;
`;

export const SyncStatValue = styled.Text<{ $color?: string }>`
  font-size: 16px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  margin-top: 3px;
  font-variant: tabular-nums;
`;

export const BmrStatusBox = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  background-color: ${({ theme }) => theme.colors.scaleBg};
  border-radius: 12px;
  padding: 13px;
  margin-bottom: 14px;
`;

export const BmrStatusWrap = styled.View`
  flex: 1;
`;

export const BmrStatusLabel = styled.Text`
  font-size: 10px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.scale};
  letter-spacing: 0.6px;
`;

export const BmrStatusValue = styled.Text`
  font-size: 22px;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.text};
  margin-vertical: 2px;
  font-variant: tabular-nums;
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

export const TemplateBox = styled.View`
  margin-top: 14px;
  padding: 14px;
  border-radius: 12px;
  background-color: ${({ theme }) => theme.colors.surfaceInset};
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.border};
`;

export const TemplateTitle = styled.Text`
  font-size: 13px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 4px;
`;

export const TemplateStep = styled.Text`
  font-size: 11px;
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 17px;
`;

export const CollapsibleHeader = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
`;

export const CollapsibleBody = styled.View`
  margin-top: 14px;
  padding-top: 14px;
  border-top-width: 1px;
  border-top-color: ${({ theme }) => theme.colors.border};
  gap: 12px;
`;

export const GuideSection = styled.View`
  gap: 5px;
`;

export const GuideTabRow = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
`;

export const GuideTabTitle = styled.Text`
  font-size: 13px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
`;

export const CodeBlock = styled.View`
  background-color: ${({ theme }) => theme.colors.surfaceInset};
  border-radius: 10px;
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.border};
  padding: 10px 12px;
`;

export const CodeText = styled.Text`
  font-size: 11px;
  color: ${({ theme }) => theme.colors.text};
  line-height: 17px;
  font-family: monospace;
`;

export const DangerButton = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding-vertical: 12px;
  border-radius: 12px;
  background-color: ${({ theme }) => theme.colors.dangerBg};
`;

export const DangerButtonText = styled.Text`
  font-size: 12px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.danger};
`;
