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
import RegisterScreen from '../register';

const bn = (k: StringKey) => translate(k, 'bn');

function fillValid() {
  const [name, email, password, confirm] = screen.UNSAFE_getAllByType(TextInput);
  fireEvent.changeText(name, 'Alice');
  fireEvent.changeText(email, 'alice@devora.ai');
  fireEvent.changeText(password, 'password123');
  fireEvent.changeText(confirm, 'password123');
}

beforeEach(() => {
  jest.clearAllMocks();
  useSettingsStore.setState({ language: 'bn' });
  useAuthStore.setState({ status: 'unauthenticated', session: null, register: jest.fn() });
});

describe('RegisterScreen', () => {
  it('renders the four account fields and the submit action', () => {
    renderWithProviders(<RegisterScreen />);
    expect(screen.getByText(bn('auth.registerTitle'))).toBeTruthy();
    expect(screen.UNSAFE_getAllByType(TextInput)).toHaveLength(4);
  });

  it('validates mismatched passwords before submitting', async () => {
    const registerFn = jest.fn();
    useAuthStore.setState({ register: registerFn });
    renderWithProviders(<RegisterScreen />);

    const [name, email, password, confirm] = screen.UNSAFE_getAllByType(TextInput);
    fireEvent.changeText(name, 'Alice');
    fireEvent.changeText(email, 'alice@devora.ai');
    fireEvent.changeText(password, 'password123');
    fireEvent.changeText(confirm, 'different123');
    fireEvent.press(screen.getByText(bn('auth.register')));

    expect(await screen.findByText(bn('error.password.mismatch'))).toBeTruthy();
    expect(registerFn).not.toHaveBeenCalled();
  });

  it('shows a form error when the email is already taken', async () => {
    const registerFn = jest.fn().mockRejectedValue(new AuthError('email_taken'));
    useAuthStore.setState({ register: registerFn });
    renderWithProviders(<RegisterScreen />);

    fillValid();
    fireEvent.press(screen.getByText(bn('auth.register')));

    expect(await screen.findByText(bn('error.emailTaken'))).toBeTruthy();
    expect(router.replace).not.toHaveBeenCalled();
  });

  it('registers and navigates home on success', async () => {
    const registerFn = jest.fn().mockResolvedValue(undefined);
    useAuthStore.setState({ register: registerFn });
    renderWithProviders(<RegisterScreen />);

    fillValid();
    fireEvent.press(screen.getByText(bn('auth.register')));

    await waitFor(() => expect(registerFn).toHaveBeenCalledTimes(1));
    expect(registerFn).toHaveBeenCalledWith({
      name: 'Alice',
      email: 'alice@devora.ai',
      password: 'password123',
      confirmPassword: 'password123',
    });
    expect(router.replace).toHaveBeenCalledWith('/');
  });
});
