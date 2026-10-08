import { router } from 'expo-router';
import { translate, type StringKey } from '@/i18n/strings';
import { useSettingsStore } from '@/stores/settings-store';
import { fireEvent, renderWithProviders, screen } from '@/test-utils/render';
import OnboardingWelcomeScreen from '../index';

const bn = (k: StringKey) => translate(k, 'bn');

beforeEach(() => {
  jest.clearAllMocks();
  useSettingsStore.setState({ language: 'bn' });
});

describe('OnboardingWelcomeScreen', () => {
  it('renders the welcome copy and start action', () => {
    renderWithProviders(<OnboardingWelcomeScreen />);
    expect(screen.getByText(bn('onboarding.welcome'))).toBeTruthy();
    expect(screen.getByText(bn('onboarding.start'))).toBeTruthy();
  });

  it('starts the assessment flow on press', () => {
    renderWithProviders(<OnboardingWelcomeScreen />);
    fireEvent.press(screen.getByText(bn('onboarding.start')));
    expect(router.push).toHaveBeenCalledWith('/(onboarding)/assessment');
  });

  it('renders in English when the language is switched', () => {
    useSettingsStore.setState({ language: 'en' });
    renderWithProviders(<OnboardingWelcomeScreen />);
    expect(screen.getByText(translate('onboarding.welcome', 'en'))).toBeTruthy();
  });
});
