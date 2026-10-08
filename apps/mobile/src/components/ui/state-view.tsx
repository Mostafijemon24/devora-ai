import { ActivityIndicator, View } from 'react-native';
import { useTheme } from '@/theme';
import { useTranslation } from '@/i18n';
import { Button } from './button';
import { Text } from './text';

interface BaseProps {
  message?: string;
}

function Centered({ children }: { children: React.ReactNode }) {
  const theme = useTheme();
  return (
    <View
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        gap: theme.spacing.md,
        padding: theme.spacing.xl,
      }}
    >
      {children}
    </View>
  );
}

export function LoadingState({ message }: BaseProps) {
  const theme = useTheme();
  const { t } = useTranslation();
  return (
    <Centered>
      <ActivityIndicator color={theme.colors.primary} />
      <Text color="textSecondary">{message ?? t('state.loading')}</Text>
    </Centered>
  );
}

export function EmptyState({ message }: BaseProps) {
  const { t } = useTranslation();
  return (
    <Centered>
      <Text variant="heading">🗂️</Text>
      <Text color="textSecondary" center>
        {message ?? t('state.empty')}
      </Text>
    </Centered>
  );
}

export function ErrorState({ message, onRetry }: BaseProps & { onRetry?: () => void }) {
  const { t } = useTranslation();
  return (
    <Centered>
      <Text variant="heading" color="danger">
        ⚠️
      </Text>
      <Text color="textSecondary" center>
        {message ?? t('state.error')}
      </Text>
      {onRetry ? <Button label={t('state.retry')} variant="secondary" onPress={onRetry} /> : null}
    </Centered>
  );
}
