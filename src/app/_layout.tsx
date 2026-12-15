import React, { useEffect, useRef } from 'react';
import { Platform } from 'react-native';
import { Tabs } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ThemeProvider } from 'styled-components/native';
import { Colors } from '@/constants/theme';
import { theme } from '@/theme/theme';
import { useAppStore } from '@/store/useAppStore';

export { ErrorBoundary } from 'expo-router';

export default function RootLayout() {
  const insets = useSafeAreaInsets();
  const hasHydrated = useAppStore((s) => s.hasHydrated);
  const hydrateExternalStorage = useAppStore((s) => s.hydrateExternalStorage);
  const syncFromSheets = useAppStore((s) => s.syncFromSheets);
  const hasAttemptedStartupSync = useRef(false);

  // Hydrate offline cache & auto-sync with Google Sheets once on app open
  useEffect(() => {
    if (!hasHydrated || hasAttemptedStartupSync.current) return;
    hasAttemptedStartupSync.current = true;

    (async () => {
      await hydrateExternalStorage();
      const id = useAppStore.getState().spreadsheetId;
      if (id) {
        await syncFromSheets(id);
      }
    })();
  }, [hasHydrated, hydrateExternalStorage, syncFromSheets]);

  // Android 3-button navigation bar is ~48-52dp — enforce minimum bottom inset so tabs never overlap
  const bottomInset =
    Platform.select({
      ios: Math.max(insets.bottom, 24),
      android: Math.max(insets.bottom, 52),
      default: Math.max(insets.bottom, 12),
    }) ?? 52;

  return (
    <ThemeProvider theme={theme}>
      <StatusBar style="light" />
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: Colors.primary,
          tabBarInactiveTintColor: Colors.textMuted,
          tabBarStyle: {
            backgroundColor: Colors.card,
            borderTopColor: Colors.border,
            borderTopWidth: 1,
            height: 58 + bottomInset,
            paddingBottom: bottomInset,
            paddingTop: 8,
            elevation: 16,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: -3 },
            shadowOpacity: 0.35,
            shadowRadius: 5,
          },
          tabBarShowLabel: true,
          tabBarLabelStyle: {
            fontSize: 10,
            fontWeight: '700',
            marginTop: 2,
          },
          headerStyle: {
            backgroundColor: Colors.background,
            borderBottomColor: Colors.border,
            borderBottomWidth: 1,
            shadowColor: 'transparent',
          },
          headerTintColor: Colors.text,
          headerTitleStyle: {
            fontWeight: '800',
            fontSize: 18,
          },
        }}>
        <Tabs.Screen
          name="index"
          options={{
            title: 'Resumen',
            headerTitle: 'Gym y Ñam · Resumen',
            tabBarIcon: ({ color, focused, size }) => (
              <Ionicons
                name={focused ? 'speedometer' : 'speedometer-outline'}
                size={size || 21}
                color={color as string}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="gym"
          options={{
            title: 'Gym',
            headerTitle: 'Actividad y Gym',
            tabBarIcon: ({ color, focused, size }) => (
              <Ionicons
                name={focused ? 'barbell' : 'barbell-outline'}
                size={size || 21}
                color={color as string}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="nutrition"
          options={{
            title: 'Ñam',
            headerTitle: 'Nutrición (Ñam)',
            tabBarIcon: ({ color, focused, size }) => (
              <Ionicons
                name={focused ? 'restaurant' : 'restaurant-outline'}
                size={size || 21}
                color={color as string}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="scale"
          options={{
            title: 'Báscula',
            headerTitle: 'Báscula & Bioimpedancia',
            tabBarIcon: ({ color, focused, size }) => (
              <Ionicons
                name={focused ? 'scale' : 'scale-outline'}
                size={size || 21}
                color={color as string}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="settings"
          options={{
            title: 'Ajustes',
            headerTitle: 'Ajustes y Sincronización',
            tabBarIcon: ({ color, focused, size }) => (
              <Ionicons
                name={focused ? 'settings' : 'settings-outline'}
                size={size || 21}
                color={color as string}
              />
            ),
          }}
        />
      </Tabs>
    </ThemeProvider>
  );
}
