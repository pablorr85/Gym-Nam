import { styled } from 'styled-components/native';

export const Wrapper = styled.View`
  margin-bottom: 12px;
`;

export const StatusRow = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  background-color: ${({ theme }) => theme.colors.card};
  border-radius: 12px;
  padding-horizontal: 12px;
  padding-vertical: 8px;
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.border};
`;

export const StatusLeft = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 8px;
  flex: 1;
  margin-right: 8px;
`;

export const StatusDot = styled.View<{ $hasError: boolean }>`
  width: 7px;
  height: 7px;
  border-radius: 4px;
  background-color: ${({ $hasError, theme }) =>
    $hasError ? theme.colors.surplus : theme.colors.primary};
`;

export const StatusText = styled.Text`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-weight: 500;
`;

export const SyncButton = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  gap: 5px;
  background-color: ${({ theme }) => theme.colors.surfaceInset};
  padding-horizontal: 10px;
  padding-vertical: 5px;
  border-radius: 8px;
`;

export const SyncButtonText = styled.Text`
  font-size: 11px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
`;

export const ErrorBox = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 6px;
  background-color: ${({ theme }) => theme.colors.surplusBg};
  border-radius: 10px;
  padding-horizontal: 10px;
  padding-vertical: 8px;
  margin-top: 6px;
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.border};
`;

export const ErrorText = styled.Text`
  font-size: 11px;
  color: ${({ theme }) => theme.colors.surplus};
  flex: 1;
  line-height: 15px;
`;

export const SetupBanner = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  background-color: ${({ theme }) => theme.colors.card};
  border-radius: 14px;
  padding: 14px;
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.borderLight};
  margin-bottom: 14px;
  gap: 10px;
`;

export const SetupLeft = styled.View`
  flex-direction: row;
  align-items: center;
  gap: 10px;
  flex: 1;
`;

export const SetupIconBox = styled.View`
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background-color: ${({ theme }) => theme.colors.primaryBg};
  justify-content: center;
  align-items: center;
`;

export const SetupTextWrap = styled.View`
  flex: 1;
`;

export const SetupTitle = styled.Text`
  font-size: 14px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
`;

export const SetupSubtitle = styled.Text`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-top: 2px;
  line-height: 16px;
`;
