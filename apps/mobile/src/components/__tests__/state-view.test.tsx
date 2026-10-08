import { translate, type StringKey } from '@/i18n/strings';
import { useSettingsStore } from '@/stores/settings-store';
import { fireEvent, renderWithProviders, screen } from '@/test-utils/render';
import { EmptyState, ErrorState, LoadingState } from '@/components/ui/state-view';

const bn = (k: StringKey) => translate(k, 'bn');

beforeEach(() => {
  jest.clearAllMocks();
  useSettingsStore.setState({ language: 'bn' });
});

describe('state views', () => {
  it('renders the default loading message', () => {
    renderWithProviders(<LoadingState />);
    expect(screen.getByText(bn('state.loading'))).toBeTruthy();
  });

  it('renders the default empty message', () => {
    renderWithProviders(<EmptyState />);
    expect(screen.getByText(bn('state.empty'))).toBeTruthy();
  });

  it('invokes the retry callback from the error state', () => {
    const onRetry = jest.fn();
    renderWithProviders(<ErrorState onRetry={onRetry} />);
    expect(screen.getByText(bn('state.error'))).toBeTruthy();
    fireEvent.press(screen.getByText(bn('state.retry')));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});
