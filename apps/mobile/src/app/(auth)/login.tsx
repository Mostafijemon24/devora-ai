import { AuthError, LoginInputSchema } from '@devora/shared';
import { Link, router } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, View } from 'react-native';
import { Button, Card, Input, Screen, Text } from '@/components/ui';
import { authErrorKey, validationKey } from '@/lib/auth-errors';
import { useTranslation, type StringKey } from '@/i18n';
import { useAuthStore } from '@/stores/auth-store';
import { useTheme } from '@/theme';

export default function LoginScreen() {
  const theme = useTheme();
  const { t } = useTranslation();
  const login = useAuthStore((s) => s.login);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: StringKey; password?: StringKey; form?: StringKey }>({});
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async () => {
    setErrors({});
    const parsed = LoginInputSchema.safeParse({ email, password });
    if (!parsed.success) {
      const field = parsed.error.issues[0];
      setErrors({ [field?.path[0] as 'email' | 'password']: validationKey(field?.message) });
      return;
    }
    setSubmitting(true);
    try {
      await login(parsed.data);
      router.replace('/');
    } catch (error) {
      const code = error instanceof AuthError ? error.code : 'unknown';
      setErrors({ form: authErrorKey(code) });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Screen>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1, justifyContent: 'center', gap: theme.spacing.lg }}
      >
        <View style={{ gap: theme.spacing.xs }}>
          <Text variant="display">{t('auth.loginTitle')}</Text>
          <Text color="textSecondary">{t('auth.loginSubtitle')}</Text>
        </View>

        <Card>
          <Input
            label={t('auth.email')}
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
            autoComplete="email"
            error={errors.email ? t(errors.email) : undefined}
          />
          <Input
            label={t('auth.password')}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            error={errors.password ? t(errors.password) : undefined}
          />
          {errors.form ? (
            <Text variant="caption" color="danger">
              {t(errors.form)}
            </Text>
          ) : null}
          <View style={{ alignItems: 'flex-end' }}>
            <Link href="/(auth)/forgot-password">
              <Text variant="caption" color="primary">
                {t('auth.forgotPassword')}
              </Text>
            </Link>
          </View>
          <Button label={t('auth.login')} fullWidth loading={submitting} onPress={onSubmit} />
        </Card>

        <View style={{ flexDirection: 'row', justifyContent: 'center', gap: theme.spacing.xs }}>
          <Text color="textSecondary">{t('auth.noAccount')}</Text>
          <Link href="/(auth)/register">
            <Text color="primary" weight="semibold">
              {t('auth.register')}
            </Text>
          </Link>
        </View>

        <Text variant="caption" color="textMuted" center>
          {t('auth.devNotice')}
        </Text>
      </KeyboardAvoidingView>
    </Screen>
  );
}
