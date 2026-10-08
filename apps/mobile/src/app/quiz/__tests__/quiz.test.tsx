import { QUIZZES } from '@devora/curriculum';
import { useLocalSearchParams } from 'expo-router';
import { translate, type StringKey } from '@/i18n/strings';
import { useAuthStore } from '@/stores/auth-store';
import { useProgressStore } from '@/stores/progress-store';
import { useSettingsStore } from '@/stores/settings-store';
import { fireEvent, renderWithProviders, screen } from '@/test-utils/render';
import QuizScreen from '../[id]';

const bn = (k: StringKey) => translate(k, 'bn');
const params = useLocalSearchParams as jest.Mock;
const sampleQuiz = QUIZZES[0]!;

beforeEach(() => {
  jest.clearAllMocks();
  useSettingsStore.setState({ language: 'bn' });
  useProgressStore.setState({ quizzes: {} });
  useAuthStore.setState({ status: 'unauthenticated', session: null });
  params.mockReturnValue({});
});

describe('QuizScreen', () => {
  it('renders an empty state for an unknown quiz id', () => {
    params.mockReturnValue({ id: 'does-not-exist' });
    renderWithProviders(<QuizScreen />);
    expect(screen.getByText(bn('quiz.empty'))).toBeTruthy();
  });

  it('renders the first question with its progress indicator', () => {
    params.mockReturnValue({ id: sampleQuiz.id });
    renderWithProviders(<QuizScreen />);
    const total = sampleQuiz.questions.length;
    expect(
      screen.getByText(`${bn('quiz.question')} 1 ${bn('quiz.of')} ${total}`),
    ).toBeTruthy();
    expect(screen.getByText(sampleQuiz.questions[0]!.prompt.bn)).toBeTruthy();
  });

  it('keeps the check action disabled until an answer is chosen', () => {
    params.mockReturnValue({ id: sampleQuiz.id });
    renderWithProviders(<QuizScreen />);
    // No response yet → pressing check is a no-op (still on question 1).
    fireEvent.press(screen.getByText(bn('quiz.check')));
    expect(screen.queryByText(bn('quiz.explanation'))).toBeNull();
  });
});
