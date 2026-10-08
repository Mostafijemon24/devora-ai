import { LESSONS } from '@devora/curriculum';
import { useLocalSearchParams } from 'expo-router';
import { translate, type StringKey } from '@/i18n/strings';
import { useAuthStore } from '@/stores/auth-store';
import { useProgressStore } from '@/stores/progress-store';
import { useSettingsStore } from '@/stores/settings-store';
import { renderWithProviders, screen } from '@/test-utils/render';
import LessonScreen from '../[slug]';

const bn = (k: StringKey) => translate(k, 'bn');
const params = useLocalSearchParams as jest.Mock;
const sampleLesson = LESSONS[0]!;

beforeEach(() => {
  jest.clearAllMocks();
  useSettingsStore.setState({ language: 'bn' });
  useProgressStore.setState({ lessons: {}, quizzes: {}, exercises: {} });
  useAuthStore.setState({ status: 'unauthenticated', session: null });
  params.mockReturnValue({});
});

describe('LessonScreen', () => {
  it('renders an empty state when the slug is missing', () => {
    params.mockReturnValue({});
    renderWithProviders(<LessonScreen />);
    expect(screen.getByText(bn('state.empty'))).toBeTruthy();
  });

  it('renders lesson content and the mark-complete action for a valid slug', () => {
    params.mockReturnValue({ slug: sampleLesson.slug });
    renderWithProviders(<LessonScreen />);
    expect(screen.getAllByText(sampleLesson.title.bn).length).toBeGreaterThan(0);
    expect(screen.getByText(bn('lesson.markComplete'))).toBeTruthy();
  });
});
