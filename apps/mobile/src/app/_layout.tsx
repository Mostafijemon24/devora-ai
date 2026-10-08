import '@/global.css';

import { QueryClientProvider } from '@tanstack/react-query';
import {
  DarkTheme,
  DefaultTheme,
  Stack,
  ThemeProvider as NavThemeProvider,
  router,
  useSegments,
} from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { queryClient } from '@/lib/query-client';
import { useAuthStore } from '@/stores/auth-store';
import { useSettingsStore } from '@/stores/settings-store';
import { ThemeProvider, useTheme } from '@/theme';

SplashScreen.preventAutoHideAsync();

function navTheme(scheme: 'light' | 'dark', colors: ReturnType<typeof useTheme>['colors']) {
  const base = scheme === 'dark' ? DarkTheme : DefaultTheme;
  return {
    ...base,
    colors: {
      ...base.colors,
      primary: colors.primary,
      background: colors.background,
      card: colors.surface,
      text: colors.text,
      border: colors.border,
    },
  };
}

function RootNavigator() {
  const theme = useTheme();
  const settingsHydrated = useSettingsStore((s) => s.hydrated);
  const authStatus = useAuthStore((s) => s.status);
  const initializeAuth = useAuthStore((s) => s.initialize);
  const segments = useSegments();

  // Restore any persisted session once on startup.
  useEffect(() => {
    initializeAuth();
  }, [initializeAuth]);

  const ready = settingsHydrated && authStatus !== 'loading';

  useEffect(() => {
    if (ready) {
      SplashScreen.hideAsync();
    }
  }, [ready]);

  // Route protection (Section 19): unauthenticated users are kept in (auth).
  useEffect(() => {
    if (!ready) return;
    const inAuthGroup = segments[0] === '(auth)';
    if (authStatus === 'unauthenticated' && !inAuthGroup) {
      router.replace('/(auth)/login');
    } else if (authStatus === 'authenticated' && inAuthGroup) {
      router.replace('/');
    }
  }, [ready, authStatus, segments]);

  if (!ready) {
    return null;
  }

  return (
    <NavThemeProvider value={navTheme(theme.scheme, theme.colors)}>
      <StatusBar style={theme.scheme === 'dark' ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: theme.colors.background } }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(onboarding)" />
        <Stack.Screen name="settings" options={{ headerShown: true, presentation: 'modal' }} />
        <Stack.Screen name="lesson/[slug]" options={{ headerShown: true }} />
        <Stack.Screen name="learn/[module]" options={{ headerShown: true }} />
      </Stack>
    </NavThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <QueryClientProvider client={queryClient}>
          <ThemeProvider>
            <RootNavigator />
          </ThemeProvider>
        </QueryClientProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
