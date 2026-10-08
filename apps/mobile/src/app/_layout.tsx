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

import { ErrorBoundary } from '@/components/error-boundary';
import { OfflineBanner } from '@/components/offline-banner';
import { queryClient } from '@/lib/query-client';
import { syncReminders } from '@/lib/reminders-sync';
import { useAuthStore } from '@/stores/auth-store';
import { useNetworkStore } from '@/stores/network-store';
import { useMentorStore } from '@/stores/mentor-store';
import { useOnboardingStore } from '@/stores/onboarding-store';
import { useProgressStore } from '@/stores/progress-store';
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
  const language = useSettingsStore((s) => s.language);
  const authStatus = useAuthStore((s) => s.status);
  const userId = useAuthStore((s) => s.session?.user.id);
  const initializeAuth = useAuthStore((s) => s.initialize);
  const onboardingStatus = useOnboardingStore((s) => s.status);
  const loadOnboarding = useOnboardingStore((s) => s.loadForUser);
  const resetOnboarding = useOnboardingStore((s) => s.reset);
  const loadProgress = useProgressStore((s) => s.loadForUser);
  const resetProgress = useProgressStore((s) => s.reset);
  const loadMentor = useMentorStore((s) => s.loadForUser);
  const resetMentor = useMentorStore((s) => s.reset);
  const segments = useSegments();

  const initializeNetwork = useNetworkStore((s) => s.initialize);

  // Restore any persisted session once on startup.
  useEffect(() => {
    initializeAuth();
  }, [initializeAuth]);

  // Subscribe to device connectivity for the lifetime of the app.
  useEffect(() => initializeNetwork(), [initializeNetwork]);

  // Reconcile OS-scheduled study reminders once settings load and whenever the
  // language changes (so the reminder text matches the chosen language).
  useEffect(() => {
    if (settingsHydrated) void syncReminders();
  }, [settingsHydrated, language]);

  // Load (or reset) per-user state whenever the auth state changes.
  useEffect(() => {
    if (authStatus === 'authenticated' && userId) {
      loadOnboarding(userId);
      loadProgress(userId);
      loadMentor(userId);
    } else if (authStatus === 'unauthenticated') {
      resetOnboarding();
      resetProgress();
      resetMentor();
    }
  }, [
    authStatus,
    userId,
    loadOnboarding,
    resetOnboarding,
    loadProgress,
    resetProgress,
    loadMentor,
    resetMentor,
  ]);

  const authReady = settingsHydrated && authStatus !== 'loading';
  const onboardingReady =
    authStatus !== 'authenticated' || onboardingStatus === 'needed' || onboardingStatus === 'done';
  const ready = authReady && onboardingReady;

  useEffect(() => {
    if (ready) {
      SplashScreen.hideAsync();
    }
  }, [ready]);

  // Route protection (Sections 19 & 3): auth gate, then onboarding gate.
  useEffect(() => {
    if (!ready) return;
    const group = segments[0];
    const inAuth = group === '(auth)';
    const inOnboarding = group === '(onboarding)';

    if (authStatus === 'unauthenticated') {
      if (!inAuth) router.replace('/(auth)/login');
      return;
    }
    if (onboardingStatus === 'needed') {
      if (!inOnboarding) router.replace('/(onboarding)');
    } else if (onboardingStatus === 'done') {
      if (inAuth || inOnboarding) router.replace('/');
    }
  }, [ready, authStatus, onboardingStatus, segments]);

  if (!ready) {
    return null;
  }

  return (
    <NavThemeProvider value={navTheme(theme.scheme, theme.colors)}>
      <StatusBar style={theme.scheme === 'dark' ? 'light' : 'dark'} />
      <OfflineBanner />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: theme.colors.background } }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(onboarding)" />
        <Stack.Screen name="settings" options={{ headerShown: true, presentation: 'modal' }} />
        <Stack.Screen name="lesson/[slug]" options={{ headerShown: true }} />
        <Stack.Screen name="learn/[module]" options={{ headerShown: true }} />
        <Stack.Screen name="quiz/[id]" options={{ headerShown: true }} />
        <Stack.Screen name="exercise/[id]" options={{ headerShown: true }} />
        <Stack.Screen name="practice/[type]" options={{ headerShown: true }} />
        <Stack.Screen name="practice/quizzes" options={{ headerShown: true }} />
        <Stack.Screen name="project/[slug]" options={{ headerShown: true }} />
        <Stack.Screen name="review" options={{ headerShown: true }} />
        <Stack.Screen name="progress" options={{ headerShown: true }} />
        <Stack.Screen name="admin/index" options={{ headerShown: true }} />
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
            <ErrorBoundary>
              <RootNavigator />
            </ErrorBoundary>
          </ThemeProvider>
        </QueryClientProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
