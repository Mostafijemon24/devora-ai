import { PROJECTS } from '@devora/curriculum';
import { useLocalSearchParams } from 'expo-router';
import { translate, type StringKey } from '@/i18n/strings';
import { useAuthStore } from '@/stores/auth-store';
import { useProgressStore } from '@/stores/progress-store';
import { useSettingsStore } from '@/stores/settings-store';
import { renderWithProviders, screen } from '@/test-utils/render';
import ProjectScreen from '../[slug]';

const bn = (k: StringKey) => translate(k, 'bn');
const params = useLocalSearchParams as jest.Mock;
const sampleProject = PROJECTS[0]!;

beforeEach(() => {
  jest.clearAllMocks();
  useSettingsStore.setState({ language: 'bn' });
  useProgressStore.setState({ projects: {} });
  useAuthStore.setState({ status: 'unauthenticated', session: null });
  params.mockReturnValue({});
});

describe('ProjectScreen', () => {
  it('renders an empty state when the project is missing', () => {
    params.mockReturnValue({ slug: 'does-not-exist' });
    renderWithProviders(<ProjectScreen />);
    expect(screen.getByText(bn('projects.empty'))).toBeTruthy();
  });

  it('renders the project goal and milestones for a valid slug', () => {
    params.mockReturnValue({ slug: sampleProject.slug });
    renderWithProviders(<ProjectScreen />);
    expect(screen.getAllByText(sampleProject.title.bn).length).toBeGreaterThan(0);
    expect(screen.getByText(`🎯 ${bn('projects.goal')}`)).toBeTruthy();
    expect(screen.getByText(bn('projects.milestones'))).toBeTruthy();
  });
});
