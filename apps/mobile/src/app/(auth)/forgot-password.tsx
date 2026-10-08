import { AuthError, ForgotPasswordInputSchema } from '@devora/shared';
import { Link } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';
import { Button, Card, Input, Screen, Text } from '@/components/ui';
import { authErrorKey } from '@/lib/auth-errors';
import { authService } from '@/services/auth';
import { useTranslation, type StringKey } from '@/i18n';
import { useTheme } from '@/theme';

export default function ForgotPasswordScreen() {
  const theme = useTheme();
  const { t } = useTranslation();

  const [email, setEmail] = useState('');
  const [error, setError] = useState<StringKey | undefined>();
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async () => {
    setError(undefined);
    const parsed = ForgotPasswordInputSchema.safeParse({ email });
    if (!parsed.success) {
      setError('error.email');
      return;
    }
    setSubmitting(true);
    try {
      await authService.requestPasswordReset(parsed.data);
      setSent(true);
    } catch (err) {
      const code = err instanceof AuthError ? err.code : 'unknown';
      setError(authErrorKey(code));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Screen>
      <View style={{ flex: 1, justifyContent: 'center', gap: theme.spacing.lg }}>
        <View style={{ gap: theme.spacing.xs }}>
          <Text variant="display">{t('auth.forgotTitle')}</Text>
          <Text color="textSecondary">{t('auth.forgotSubtitle')}</Text>
        </View>

        <Card>
          {sent ? (
            <Text color="success">{t('auth.resetSent')}</Text>
          ) : (
            <>
              <Input
                label={t('auth.email')}
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
                error={error ? t(error) : undefined}
              />
              <Button
                label={t('auth.sendResetLink')}
                fullWidth
                loading={submitting}
                onPress={onSubmit}
              />
            </>
          )}
        </Card>

        <View style={{ alignItems: 'center' }}>
          <Link href="/(auth)/login">
            <Text color="primary" weight="semibold">
              {t('auth.login')}
            </Text>
          </Link>
        </View>
      </View>
    </Screen>
  );
}
