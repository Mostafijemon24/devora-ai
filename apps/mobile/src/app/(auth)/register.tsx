import { AuthError, RegisterInputSchema } from '@devora/shared';
import { Link, router } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, View } from 'react-native';
import { Button, Card, Input, Screen, Text } from '@/components/ui';
import { authErrorKey, validationKey } from '@/lib/auth-errors';
import { useTranslation, type StringKey } from '@/i18n';
import { useAuthStore } from '@/stores/auth-store';
import { useTheme } from '@/theme';

type FieldErrors = Partial<Record<'name' | 'email' | 'password' | 'confirmPassword' | 'form', StringKey>>;

export default function RegisterScreen() {
  const theme = useTheme();
  const { t } = useTranslation();
  const register = useAuthStore((s) => s.register);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async () => {
    setErrors({});
    const parsed = RegisterInputSchema.safeParse({ name, email, password, confirmPassword });
    if (!parsed.success) {
      const field = parsed.error.issues[0];
      const key = field?.path[0] as keyof FieldErrors;
      setErrors({ [key]: validationKey(field?.message) });
      return;
    }
    setSubmitting(true);
    try {
      await register(parsed.data);
      router.replace('/');
    } catch (error) {
      const code = error instanceof AuthError ? error.code : 'unknown';
      setErrors({ form: authErrorKey(code) });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Screen scroll>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ gap: theme.spacing.lg }}
      >
        <View style={{ gap: theme.spacing.xs }}>
          <Text variant="display">{t('auth.registerTitle')}</Text>
          <Text color="textSecondary">{t('auth.registerSubtitle')}</Text>
        </View>

        <Card>
          <Input
            label={t('auth.name')}
            value={name}
            onChangeText={setName}
            autoComplete="name"
            error={errors.name ? t(errors.name) : undefined}
          />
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
          <Input
            label={t('auth.confirmPassword')}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry
            error={errors.confirmPassword ? t(errors.confirmPassword) : undefined}
          />
          {errors.form ? (
            <Text variant="caption" color="danger">
              {t(errors.form)}
            </Text>
          ) : null}
          <Button label={t('auth.register')} fullWidth loading={submitting} onPress={onSubmit} />
        </Card>

        <View style={{ flexDirection: 'row', justifyContent: 'center', gap: theme.spacing.xs }}>
          <Text color="textSecondary">{t('auth.haveAccount')}</Text>
          <Link href="/(auth)/login">
            <Text color="primary" weight="semibold">
              {t('auth.login')}
            </Text>
          </Link>
        </View>
      </KeyboardAvoidingView>
    </Screen>
  );
}
