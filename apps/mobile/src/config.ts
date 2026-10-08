import Constants from 'expo-constants';

/**
 * Backend base URL. When null, the app runs fully offline against the local
 * mock services (the default, backendless experience). Set `extra.apiBaseUrl`
 * in app config (or EXPO_PUBLIC_API_BASE_URL) to point at the Devora API; the
 * swappable Http services then take over — no other code changes.
 */
const fromExtra = (Constants.expoConfig?.extra as { apiBaseUrl?: string } | undefined)?.apiBaseUrl;
const fromEnv = process.env.EXPO_PUBLIC_API_BASE_URL;

export const API_BASE_URL: string | null = fromExtra ?? fromEnv ?? null;

export const isBackendEnabled = (): boolean => !!API_BASE_URL;
