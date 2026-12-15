import React from 'react';
import { ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Colors } from '@/constants/theme';
import { useAppStore } from '@/store/useAppStore';
import {
  ErrorBox,
  ErrorText,
  SetupBanner,
  SetupIconBox,
  SetupLeft,
  SetupSubtitle,
  SetupTextWrap,
  SetupTitle,
  StatusDot,
  StatusLeft,
  StatusRow,
  StatusText,
  SyncButton,
  SyncButtonText,
  Wrapper,
} from './SyncStatusBanner.styles';

const formatSyncTimestamp = (iso: string | null): string => {
  if (!iso) return 'Sin sincronizar';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return 'Sincronizado';
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const hours = String(d.getHours()).padStart(2, '0');
  const mins = String(d.getMinutes()).padStart(2, '0');
  return `${day}/${month} ${hours}:${mins}`;
};

export const SyncStatusBanner: React.FC = () => {
  const spreadsheetId = useAppStore((s) => s.spreadsheetId);
  const lastSyncedAt = useAppStore((s) => s.lastSyncedAt);
  const isSyncing = useAppStore((s) => s.isSyncing);
  const syncError = useAppStore((s) => s.syncError);
  const syncFromSheets = useAppStore((s) => s.syncFromSheets);

  if (!spreadsheetId) {
    return (
      <SetupBanner onPress={() => router.push('/settings')} activeOpacity={0.8}>
        <SetupLeft>
          <SetupIconBox>
            <Ionicons name="document-text-outline" size={18} color={Colors.primary} />
          </SetupIconBox>
          <SetupTextWrap>
            <SetupTitle>Conecta tu Google Sheet</SetupTitle>
            <SetupSubtitle>
              Añade tu SPREADSHEET_ID en Ajustes para cargar tus datos de Deporte y Comida.
            </SetupSubtitle>
          </SetupTextWrap>
        </SetupLeft>
        <Ionicons name="chevron-forward" size={18} color={Colors.primary} />
      </SetupBanner>
    );
  }

  return (
    <Wrapper>
      <StatusRow>
        <StatusLeft>
          <StatusDot $hasError={Boolean(syncError)} />
          <StatusText numberOfLines={1}>
            {isSyncing
              ? 'Sincronizando con Google Sheets...'
              : `Sheet · ${formatSyncTimestamp(lastSyncedAt)}`}
          </StatusText>
        </StatusLeft>

        <SyncButton
          onPress={() => {
            void syncFromSheets();
          }}
          disabled={isSyncing}
          activeOpacity={0.7}>
          {isSyncing ? (
            <ActivityIndicator size="small" color={Colors.primary} />
          ) : (
            <>
              <Ionicons name="sync-outline" size={14} color={Colors.primary} />
              <SyncButtonText>Sincronizar</SyncButtonText>
            </>
          )}
        </SyncButton>
      </StatusRow>

      {syncError ? (
        <ErrorBox>
          <Ionicons name="warning-outline" size={14} color={Colors.surplus} />
          <ErrorText>{syncError}</ErrorText>
        </ErrorBox>
      ) : null}
    </Wrapper>
  );
};
