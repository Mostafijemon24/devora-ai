import { toUserMessage } from '@devora/shared';
import { Component, type ReactNode } from 'react';
import { View } from 'react-native';
import { Button, Screen, Text } from '@/components/ui';
import { useTranslation } from '@/i18n';
import { useTheme } from '@/theme';

interface Props {
  children: ReactNode;
}

interface State {
  error: Error | null;
}

/** Bilingual fallback UI shown when a render error is caught. */
function ErrorFallback({ error, onReset }: { error: Error; onReset: () => void }) {
  const { t, language } = useTranslation();
  const theme = useTheme();

  return (
    <Screen>
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: theme.spacing.md }}>
        <Text variant="display">⚠️</Text>
        <Text variant="title" weight="bold" center>
          {t('error.title')}
        </Text>
        <Text color="textSecondary" center>
          {t('error.message')}
        </Text>
        <Text variant="caption" color="textMuted" center>
          {toUserMessage(error, language)}
        </Text>
        <Button label={t('error.retry')} onPress={onReset} />
      </View>
    </Screen>
  );
}

/**
 * App-wide error boundary (Section 43). Prevents a single render crash from
 * white-screening the app; persisted progress is untouched, so "Try again"
 * re-renders cleanly. Diagnostics are logged in dev only — never shown raw.
 */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: { componentStack?: string | null }): void {
    if (__DEV__) {
      // eslint-disable-next-line no-console
      console.error('[ErrorBoundary]', error, info.componentStack);
    }
  }

  reset = (): void => this.setState({ error: null });

  render(): ReactNode {
    if (this.state.error) {
      return <ErrorFallback error={this.state.error} onReset={this.reset} />;
    }
    return this.props.children;
  }
}
