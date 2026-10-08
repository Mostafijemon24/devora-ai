import { Text } from 'react-native';
import { translate, type StringKey } from '@/i18n/strings';
import { useSettingsStore } from '@/stores/settings-store';
import { ErrorBoundary } from '@/components/error-boundary';
import { renderWithProviders, screen } from '@/test-utils/render';

const bn = (k: StringKey) => translate(k, 'bn');

function Boom(): never {
  throw new Error('kaboom');
}

beforeEach(() => {
  jest.clearAllMocks();
  useSettingsStore.setState({ language: 'bn' });
  // ErrorBoundary logs in dev; keep the test output clean.
  jest.spyOn(console, 'error').mockImplementation(() => {});
});

describe('ErrorBoundary', () => {
  it('renders the bilingual fallback when a child throws', () => {
    renderWithProviders(
      <ErrorBoundary>
        <Boom />
      </ErrorBoundary>,
    );
    expect(screen.getByText(bn('error.title'))).toBeTruthy();
    expect(screen.getByText(bn('error.retry'))).toBeTruthy();
  });

  it('renders children normally when there is no error', () => {
    renderWithProviders(
      <ErrorBoundary>
        <Text>healthy</Text>
      </ErrorBoundary>,
    );
    expect(screen.getByText('healthy')).toBeTruthy();
  });
});
