import { router } from 'expo-router';
import { translate, type StringKey } from '@/i18n/strings';
import { useProgressStore } from '@/stores/progress-store';
import { useSettingsStore } from '@/stores/settings-store';
import { fireEvent, renderWithProviders, screen } from '@/test-utils/render';
import PracticeScreen from '../practice';

const bn = (k: StringKey) => translate(k, 'bn');

beforeEach(() => {
  jest.clearAllMocks();
  useSettingsStore.setState({ language: 'bn' });
  useProgressStore.setState({ exercises: {}, quizzes: {} });
});

describe('PracticeScreen', () => {
  it('renders the practice categories', () => {
    renderWithProviders(<PracticeScreen />);
    expect(screen.getByText(bn('practice.title'))).toBeTruthy();
    expect(screen.getByText(bn('practice.quiz'))).toBeTruthy();
    expect(screen.getByText(bn('practice.coding'))).toBeTruthy();
  });

  it('shows a coming-soon badge for unavailable categories', () => {
    renderWithProviders(<PracticeScreen />);
    expect(screen.getAllByText(bn('practice.comingSoon')).length).toBeGreaterThan(0);
  });

  it('navigates to the quizzes list when available', () => {
    renderWithProviders(<PracticeScreen />);
    fireEvent.press(screen.getByText(bn('practice.quiz')));
    expect(router.push).toHaveBeenCalledWith('/practice/quizzes');
  });
});
