/* eslint-disable @typescript-eslint/no-require-imports */
// Jest setup for screen tests. Mocks native/navigation modules that have no
// implementation under the jest-expo (node) environment.

// AsyncStorage: official in-memory jest mock.
jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

// Reanimated: official jest mock (no-op worklets).
jest.mock('react-native-reanimated', () => {
  const Reanimated = require('react-native-reanimated/mock');
  Reanimated.default.call = () => {};
  return Reanimated;
});

// Gesture handler jest setup.
require('react-native-gesture-handler/jestSetup');

// expo-router: lightweight mock exposing the APIs screens use.
// useLocalSearchParams is a jest.fn so individual tests can set route params.
jest.mock('expo-router', () => {
  const React = require('react');
  const { Text } = require('react-native');
  const router = {
    push: jest.fn(),
    replace: jest.fn(),
    back: jest.fn(),
    navigate: jest.fn(),
    setParams: jest.fn(),
  };
  const Link = ({ children }: { children: React.ReactNode }) =>
    React.createElement(Text, null, children);
  const Stack: any = ({ children }: { children: React.ReactNode }) =>
    React.createElement(React.Fragment, null, children);
  Stack.Screen = () => null;
  return {
    __esModule: true,
    router,
    useRouter: () => router,
    useLocalSearchParams: jest.fn(() => ({})),
    useGlobalSearchParams: jest.fn(() => ({})),
    useSegments: () => [],
    usePathname: () => '/',
    useFocusEffect: () => {},
    Link,
    Stack,
    Redirect: () => null,
    SplashScreen: { preventAutoHideAsync: jest.fn(), hideAsync: jest.fn() },
  };
});

// expo-network: avoid importing the native module under node.
jest.mock('expo-network', () => ({
  __esModule: true,
  getNetworkStateAsync: jest.fn().mockResolvedValue({ isConnected: true, isInternetReachable: true }),
  addNetworkStateListener: jest.fn(() => ({ remove: jest.fn() })),
}));

// expo-notifications: no-op mock (used indirectly via the reminders service).
jest.mock('expo-notifications', () => ({
  __esModule: true,
  setNotificationHandler: jest.fn(),
  getPermissionsAsync: jest.fn().mockResolvedValue({ status: 'granted', granted: true }),
  requestPermissionsAsync: jest.fn().mockResolvedValue({ status: 'granted', granted: true }),
  scheduleNotificationAsync: jest.fn().mockResolvedValue('id'),
  cancelAllScheduledNotificationsAsync: jest.fn().mockResolvedValue(undefined),
  setNotificationChannelAsync: jest.fn().mockResolvedValue(undefined),
  AndroidImportance: { DEFAULT: 3, HIGH: 4 },
  SchedulableTriggerInputTypes: { DAILY: 'daily' },
}));

// Silence noisy act/animation warnings that are not actionable in unit renders.
const originalError = console.error;
jest.spyOn(console, 'error').mockImplementation((...args: unknown[]) => {
  const msg = typeof args[0] === 'string' ? args[0] : '';
  if (msg.includes('not wrapped in act') || msg.includes('useNativeDriver')) return;
  originalError(...(args as []));
});
