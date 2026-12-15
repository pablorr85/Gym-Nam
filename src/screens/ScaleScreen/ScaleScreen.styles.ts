import { styled } from 'styled-components/native';

export const HeroCard = styled.View`
  background-color: ${({ theme }) => theme.colors.card};
  border-radius: 20px;
  padding: 18px;
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.scale};
  margin-bottom: 16px;
`;

export const HeroTopRow = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: flex-start;
`;

export const HeroLabel = styled.Text`
  font-size: 11px;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.scale};
  letter-spacing: 0.8px;
`;

export const HeroBmrValue = styled.Text`
  font-size: 32px;
  font-weight: 900;
  color: ${({ theme }) => theme.colors.text};
  margin-vertical: 4px;
`;

export const HeroSubtitle = styled.Text`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textSecondary};
  max-width: 240px;
  line-height: 16px;
`;

export const HeroIconBox = styled.View`
  width: 46px;
  height: 46px;
  border-radius: 14px;
  background-color: ${({ theme }) => theme.colors.scaleBg};
  justify-content: center;
  align-items: center;
`;

export const HeroLatestRow = styled.View`
  border-top-width: 1px;
  border-top-color: ${({ theme }) => theme.colors.border};
  padding-top: 10px;
  margin-top: 12px;
`;

export const HeroLatestText = styled.Text`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

export const OcrBox = styled.View`
  background-color: ${({ theme }) => theme.colors.background};
  border-radius: 14px;
  padding: 14px;
  margin-bottom: 16px;
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.border};
`;

export const OcrSectionTitle = styled.Text`
  font-size: 12px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.scale};
  margin-bottom: 10px;
  text-transform: uppercase;
`;

export const ImportScreenshotBtn = styled.TouchableOpacity`
  align-items: center;
  justify-content: center;
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.border};
  border-style: dashed;
  border-radius: 12px;
  padding-vertical: 20px;
  gap: 4px;
`;

export const ImportScreenshotText = styled.Text`
  font-size: 13px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  margin-top: 4px;
`;

export const ImportScreenshotSub = styled.Text`
  font-size: 11px;
  color: ${({ theme }) => theme.colors.textMuted};
`;

export const ScreenshotPreviewWrapper = styled.View`
  position: relative;
  height: 180px;
  border-radius: 12px;
  overflow: hidden;
  margin-bottom: 10px;
`;

export const ScreenshotPreview = styled.Image`
  width: 100%;
  height: 100%;
  background-color: #000000;
`;

export const RemoveScreenshotBtn = styled.TouchableOpacity`
  position: absolute;
  top: 8px;
  right: 8px;
  background-color: rgba(0, 0, 0, 0.6);
  border-radius: 20px;
`;

export const RunOcrButton = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background-color: ${({ theme }) => theme.colors.scale};
  border-radius: 12px;
  padding-vertical: 12px;
`;

export const RunOcrButtonText = styled.Text`
  font-size: 14px;
  font-weight: 800;
  color: #000000;
`;

export const OcrNotesBox = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 6px;
  background-color: ${({ theme }) => theme.colors.scaleBg};
  border-radius: 10px;
  padding: 10px;
  margin-top: 8px;
`;

export const OcrNotesText = styled.Text`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.scale};
  flex: 1;
`;

export const DateLabelRow = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`;

export const FieldLabel = styled.Text`
  font-size: 12px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.textSecondary};
  text-transform: uppercase;
  margin-bottom: 6px;
  margin-top: 8px;
`;

export const TodayQuickBtn = styled.Text`
  font-size: 12px;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.scale};
  padding-horizontal: 8px;
  padding-vertical: 2px;
`;

export const StyledInput = styled.TextInput<{ $highlight?: boolean }>`
  background-color: ${({ theme }) => theme.colors.background};
  border-radius: 12px;
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.border};
  padding-horizontal: 14px;
  padding-vertical: 10px;
  color: ${({ theme }) => theme.colors.text};
  font-size: ${({ $highlight }) => ($highlight ? '16px' : '15px')};
  font-weight: ${({ $highlight }) => ($highlight ? '700' : '400')};
`;

export const FormRow = styled.View`
  flex-direction: row;
  gap: 12px;
`;

export const HalfCol = styled.View`
  flex: 1;
`;

export const SaveScaleButton = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background-color: ${({ theme }) => theme.colors.scale};
  border-radius: 14px;
  padding-vertical: 14px;
  margin-top: 18px;
`;

export const SaveScaleButtonText = styled.Text`
  font-size: 15px;
  font-weight: 800;
  color: #000000;
`;

export const ScaleHistoryCard = styled.View`
  background-color: ${({ theme }) => theme.colors.card};
  border-radius: 16px;
  padding: 16px;
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.border};
  margin-bottom: 12px;
`;

export const HistoryTopRow = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
`;

export const HistoryWeight = styled.Text`
  font-size: 22px;
  font-weight: 900;
  color: ${({ theme }) => theme.colors.text};
`;

export const HistoryDate = styled.Text`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textMuted};
  margin-top: 2px;
`;

export const DiffBadge = styled.View<{ $bg: string }>`
  padding-horizontal: 10px;
  padding-vertical: 4px;
  border-radius: 8px;
  background-color: ${({ $bg }) => $bg};
`;

export const DiffBadgeText = styled.Text<{ $color: string }>`
  font-size: 13px;
  font-weight: 800;
  color: ${({ $color }) => $color};
`;

export const HistoryMetricsRow = styled.View`
  flex-direction: row;
  gap: 16px;
  margin-vertical: 4px;
`;

export const HistoryMetric = styled.Text`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

export const HistoryFooter = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  border-top-width: 1px;
  border-top-color: ${({ theme }) => theme.colors.border};
  padding-top: 8px;
  margin-top: 6px;
`;

export const HistoryNotesText = styled.Text`
  font-size: 11px;
  color: ${({ theme }) => theme.colors.textMuted};
  font-style: italic;
  flex: 1;
`;

export const DeleteButton = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  gap: 4px;
`;

export const DeleteButtonText = styled.Text`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.danger};
  font-weight: 600;
`;
