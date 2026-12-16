import { styled } from 'styled-components/native';

export const ScreenScroll = styled.ScrollView.attrs({
  contentContainerStyle: {
    padding: 16,
    paddingBottom: 100,
  },
})`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.background};
`;

export const Card = styled.View`
  background-color: ${({ theme }) => theme.colors.card};
  border-radius: 16px;
  padding: 18px;
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.border};
  margin-bottom: 14px;
  shadow-color: #1c1917;
  shadow-offset: 0px 2px;
  shadow-opacity: 0.04;
  shadow-radius: 8px;
  elevation: 1;
`;

export const CardHeader = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;
`;

export const CardHeaderLeft = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 10px;
  flex: 1;
`;

export const HeaderTextWrap = styled.View`
  flex: 1;
`;

export const IconBox = styled.View<{ $bg: string }>`
  width: 34px;
  height: 34px;
  border-radius: 10px;
  background-color: ${({ $bg }) => $bg};
  justify-content: center;
  align-items: center;
`;

export const CardTitle = styled.Text`
  font-size: 15px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  letter-spacing: -0.2px;
`;

export const CardSubtitle = styled.Text`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textMuted};
  margin-top: 1px;
`;

export const StatsRow = styled.View`
  flex-direction: row;
  gap: 10px;
  margin-bottom: 10px;
`;

export const ProgressTrack = styled.View<{ $height?: number }>`
  height: ${({ $height }) => `${$height ?? 6}px`};
  background-color: ${({ theme }) => theme.colors.surfaceInset};
  border-radius: 999px;
  overflow: hidden;
`;

export const ProgressFill = styled.View<{ $widthPct: number; $color: string }>`
  height: 100%;
  border-radius: 999px;
  width: ${({ $widthPct }) => `${Math.max(0, Math.min(100, $widthPct))}%`};
  background-color: ${({ $color }) => $color};
`;

export const Bold = styled.Text`
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
`;

export const SectionTitle = styled.Text`
  font-size: 13px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.textSecondary};
  text-transform: uppercase;
  letter-spacing: 0.6px;
  margin-bottom: 10px;
  margin-top: 6px;
`;

export const SectionMiniTitle = styled.Text`
  font-size: 11px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.textMuted};
  text-transform: uppercase;
  letter-spacing: 0.7px;
  margin-bottom: 10px;
`;

export const EmptyInlineText = styled.Text`
  font-size: 13px;
  color: ${({ theme }) => theme.colors.textMuted};
  line-height: 19px;
`;

export const EmptyCard = styled.View`
  background-color: ${({ theme }) => theme.colors.card};
  border-radius: 16px;
  padding: 28px;
  align-items: center;
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.border};
`;

export const EmptyCardTitle = styled.Text`
  font-size: 15px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  margin-top: 10px;
`;

export const EmptyCardSub = styled.Text`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textMuted};
  text-align: center;
  margin-top: 4px;
  line-height: 18px;
`;

export const MiniTag = styled.View<{ $bg: string }>`
  flex-direction: row;
  align-items: center;
  gap: 3px;
  padding-horizontal: 7px;
  padding-vertical: 2px;
  border-radius: 6px;
  background-color: ${({ $bg }) => $bg};
`;

export const MiniTagText = styled.Text<{ $color: string }>`
  font-size: 10px;
  font-weight: 700;
  color: ${({ $color }) => $color};
`;
