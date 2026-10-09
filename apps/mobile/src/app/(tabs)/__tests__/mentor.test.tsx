import { translate, type StringKey } from '@/i18n/strings';
import { useMentorStore } from '@/stores/mentor-store';
import { useNetworkStore } from '@/stores/network-store';
import { useProgressStore } from '@/stores/progress-store';
import { useSettingsStore } from '@/stores/settings-store';
import { fireEvent, renderWithProviders, screen } from '@/test-utils/render';
import MentorScreen from '../mentor';

const bn = (k: StringKey) => translate(k, 'bn');

beforeEach(() => {
  jest.clearAllMocks();
  useSettingsStore.setState({ language: 'bn' });
  useNetworkStore.setState({ online: true });
  useProgressStore.setState({ lessons: {}, mistakes: [], xp: 0 });
  useMentorStore.setState({ mode: 'teacher', items: [], sending: false, hints: {}, setMode: jest.fn() });
});

describe('MentorScreen', () => {
  it('renders the title, context card and empty chat prompt', () => {
    renderWithProviders(<MentorScreen />);
    expect(screen.getByText(bn('mentor.title'))).toBeTruthy();
    expect(screen.getByText(`🧠 ${bn('mentor.context.title')}`)).toBeTruthy();
    expect(screen.getByText(bn('mentor.emptyChat'))).toBeTruthy();
  });

  it('switches the active mentor mode on tap', () => {
    const setMode = jest.fn();
    useMentorStore.setState({ setMode });
    renderWithProviders(<MentorScreen />);
    fireEvent.press(screen.getByText(bn('mentor.mode.socratic')));
    expect(setMode).toHaveBeenCalledWith('socratic');
  });

  it('shows the offline note when connectivity drops', () => {
    useNetworkStore.setState({ online: false });
    renderWithProviders(<MentorScreen />);
    expect(screen.getByText(bn('offline.mentorNote'))).toBeTruthy();
  });

  it('shows a rate-limit error banner with wait time and a working retry action', () => {
    const retry = jest.fn();
    useMentorStore.setState({ error: { kind: 'rateLimit', retryAfterSeconds: 30 }, retry });
    renderWithProviders(<MentorScreen />);

    // Localized message mentions the wait time, not any raw exception.
    expect(screen.getByText(/30/)).toBeTruthy();
    expect(screen.getByText(bn('mentor.error.seconds'), { exact: false })).toBeTruthy();

    fireEvent.press(screen.getByText(bn('mentor.error.retry')));
    expect(retry).toHaveBeenCalled();
  });

  it('shows a reauthentication action for an auth error (not a plain retry)', () => {
    useMentorStore.setState({ error: { kind: 'auth' } });
    renderWithProviders(<MentorScreen />);
    expect(screen.getByText(bn('mentor.error.auth'))).toBeTruthy();
    expect(screen.getByText(bn('mentor.error.reauth'))).toBeTruthy();
    expect(screen.queryByText(bn('mentor.error.retry'))).toBeNull();
  });
});
