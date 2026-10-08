import { MODULES, getLessonsForModule } from '@devora/curriculum';
import { router } from 'expo-router';
import { translate, type StringKey } from '@/i18n/strings';
import { useProgressStore } from '@/stores/progress-store';
import { useSettingsStore } from '@/stores/settings-store';
import { fireEvent, renderWithProviders, screen } from '@/test-utils/render';
import LearnScreen from '../learn';

const bn = (k: StringKey) => translate(k, 'bn');

beforeEach(() => {
  jest.clearAllMocks();
  useSettingsStore.setState({ language: 'bn' });
  useProgressStore.setState({ lessons: {} });
});

describe('LearnScreen', () => {
  it('renders the roadmap header and every module level', () => {
    renderWithProviders(<LearnScreen />);
    expect(screen.getByText(bn('learn.roadmap'))).toBeTruthy();
    expect(screen.getAllByText(new RegExp(`^${bn('learn.level')} \\d+$`)).length).toBeGreaterThan(0);
  });

  it('opens an unlocked module with lessons', () => {
    const firstPlayable = MODULES.find((m) => getLessonsForModule(m.id).length > 0);
    expect(firstPlayable).toBeDefined();
    renderWithProviders(<LearnScreen />);

    // The first level is always unlocked; press its card title (press bubbles to the Card).
    fireEvent.press(screen.getByText(firstPlayable!.title.bn));
    expect(router.push).toHaveBeenCalledWith({
      pathname: '/learn/[module]',
      params: { module: firstPlayable!.slug },
    });
  });
});
