import { translate, type StringKey } from '@/i18n/strings';
import { useOnboardingStore } from '@/stores/onboarding-store';
import { useProgressStore } from '@/stores/progress-store';
import { useSettingsStore } from '@/stores/settings-store';
import { renderWithProviders, screen } from '@/test-utils/render';
import HomeScreen from '../index';

const bn = (k: StringKey) => translate(k, 'bn');

beforeEach(() => {
  jest.clearAllMocks();
  useSettingsStore.setState({ language: 'bn' });
  useProgressStore.setState({
    lessons: {},
    exercises: {},
    quizzes: {},
    reviews: {},
    mistakes: [],
    xp: 0,
    streak: { current: 0, longest: 0, lastActiveDate: '' },
  });
  useOnboardingStore.setState({ answers: undefined });
});

describe('HomeScreen', () => {
  it('renders the daily goal, streak and plan cards in a fresh account', () => {
    renderWithProviders(<HomeScreen />);
    expect(screen.getByText(bn('home.todaysGoal'))).toBeTruthy();
    expect(screen.getByText(bn('home.streak'))).toBeTruthy();
    expect(screen.getByText(`🗓️ ${bn('home.plan.title')}`)).toBeTruthy();
  });

  it('renders in English when the language is switched', () => {
    useSettingsStore.setState({ language: 'en' });
    renderWithProviders(<HomeScreen />);
    expect(screen.getByText(translate('home.todaysGoal', 'en'))).toBeTruthy();
  });
});
