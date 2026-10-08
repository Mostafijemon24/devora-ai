import { LANGUAGE_LABELS, type AuthSession } from '@devora/shared';
import { router } from 'expo-router';
import { translate, type StringKey } from '@/i18n/strings';
import { useAuthStore } from '@/stores/auth-store';
import { useNetworkStore } from '@/stores/network-store';
import { useSettingsStore } from '@/stores/settings-store';
import { fireEvent, renderWithProviders, screen, waitFor } from '@/test-utils/render';
import SettingsScreen from '../settings';

// The reminder sync pulls in the native notifications service; stub it out.
jest.mock('@/lib/reminders-sync', () => ({ syncReminders: jest.fn() }));

const bn = (k: StringKey) => translate(k, 'bn');

const session: AuthSession = {
  user: {
    id: 'u-1',
    email: 'learner@devora.ai',
    role: 'learner',
    createdAt: new Date().toISOString(),
    verifiedAt: null,
  },
  tokens: { accessToken: 'a', refreshToken: 'r', expiresAt: Date.now() + 3600_000 },
};

beforeEach(() => {
  jest.clearAllMocks();
  useSettingsStore.setState({ language: 'bn', themeMode: 'system', notificationsEnabled: false });
  useNetworkStore.setState({ online: true });
  useAuthStore.setState({ session, logout: jest.fn().mockResolvedValue(undefined) });
});

describe('SettingsScreen', () => {
  it('renders the account email and settings sections', () => {
    renderWithProviders(<SettingsScreen />);
    expect(screen.getByText(session.user.email)).toBeTruthy();
    expect(screen.getByText(bn('settings.language'))).toBeTruthy();
    expect(screen.getByText(bn('settings.theme'))).toBeTruthy();
  });

  it('switches the UI language when a language option is selected', () => {
    renderWithProviders(<SettingsScreen />);
    expect(screen.getByText(bn('settings.language'))).toBeTruthy();
    fireEvent.press(screen.getByText(LANGUAGE_LABELS.en));
    expect(screen.getByText(translate('settings.language', 'en'))).toBeTruthy();
  });

  it('logs the user out', async () => {
    const logout = jest.fn().mockResolvedValue(undefined);
    useAuthStore.setState({ logout });
    renderWithProviders(<SettingsScreen />);
    fireEvent.press(screen.getByText(bn('auth.logout')));
    expect(router.back).toHaveBeenCalled();
    await waitFor(() => expect(logout).toHaveBeenCalledTimes(1));
  });

  it('hides the admin entry for non-admin users', () => {
    renderWithProviders(<SettingsScreen />);
    expect(screen.queryByText(bn('admin.open'))).toBeNull();
  });

  it('shows the admin entry for admin users', () => {
    useAuthStore.setState({ session: { ...session, user: { ...session.user, role: 'admin' } } });
    renderWithProviders(<SettingsScreen />);
    expect(screen.getByText(bn('admin.open'))).toBeTruthy();
  });
});
