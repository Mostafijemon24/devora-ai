import { AuthError } from '@devora/shared';
import { router } from 'expo-router';
import { TextInput } from 'react-native';
import { translate, type StringKey } from '@/i18n/strings';
import { useAuthStore } from '@/stores/auth-store';
import { useSettingsStore } from '@/stores/settings-store';
import {
  fireEvent,
  renderWithProviders,
  screen,
  waitFor,
} from '@/test-utils/render';
import LoginScreen from '../login';

const bn = (k: StringKey) => translate(k, 'bn');

beforeEach(() => {
  jest.clearAllMocks();
  useSettingsStore.setState({ language: 'bn' });
  useAuthStore.setState({ status: 'unauthenticated', session: null, login: jest.fn() });
});

describe('LoginScreen', () => {
  it('renders the title and primary action', () => {
    renderWithProviders(<LoginScreen />);
    expect(screen.getByText(bn('auth.loginTitle'))).toBeTruthy();
    expect(screen.getByText(bn('auth.login'))).toBeTruthy();
  });

  it('shows a validation error and does not submit when fields are empty', async () => {
    const login = jest.fn();
    useAuthStore.setState({ login });
    renderWithProviders(<LoginScreen />);

    fireEvent.press(screen.getByText(bn('auth.login')));

    expect(await screen.findByText(bn('error.email'))).toBeTruthy();
    expect(login).not.toHaveBeenCalled();
  });

  it('surfaces a form error when authentication fails', async () => {
    const login = jest.fn().mockRejectedValue(new AuthError('invalid_credentials'));
    useAuthStore.setState({ login });
    renderWithProviders(<LoginScreen />);

    const [email, password] = screen.UNSAFE_getAllByType(TextInput);
    fireEvent.changeText(email, 'user@devora.ai');
    fireEvent.changeText(password, 'password123');
    fireEvent.press(screen.getByText(bn('auth.login')));

    expect(await screen.findByText(bn('error.invalidCredentials'))).toBeTruthy();
    expect(router.replace).not.toHaveBeenCalled();
  });

  it('logs in and navigates home on success', async () => {
    const login = jest.fn().mockResolvedValue(undefined);
    useAuthStore.setState({ login });
    renderWithProviders(<LoginScreen />);

    const [email, password] = screen.UNSAFE_getAllByType(TextInput);
    fireEvent.changeText(email, 'user@devora.ai');
    fireEvent.changeText(password, 'password123');
    fireEvent.press(screen.getByText(bn('auth.login')));

    await waitFor(() =>
      expect(login).toHaveBeenCalledWith({ email: 'user@devora.ai', password: 'password123' }),
    );
    expect(router.replace).toHaveBeenCalledWith('/');
  });

  it('renders in English when the language is switched', () => {
    useSettingsStore.setState({ language: 'en' });
    renderWithProviders(<LoginScreen />);
    expect(screen.getByText(translate('auth.loginTitle', 'en'))).toBeTruthy();
  });
});
