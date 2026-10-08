import { router } from 'expo-router';
import { View } from 'react-native';
import { Button, Card, Screen, Text } from '@/components/ui';
import { useTranslation } from '@/i18n';
import { useTheme } from '@/theme';

export default function LoginScreen() {
  const theme = useTheme();
  const { t } = useTranslation();

  return (
    <Screen>
      <View style={{ flex: 1, justifyContent: 'center', gap: theme.spacing.lg }}>
        <Text variant="display" center>
          {t('app.name')}
        </Text>
        <Text color="textSecondary" center>
          {t('app.tagline')}
        </Text>
        <Card>
          <Text variant="heading">{t('auth.login')}</Text>
          <Text color="textSecondary">{t('auth.comingSoon')}</Text>
        </Card>
        <Button label={t('tab.home')} fullWidth onPress={() => router.replace('/')} />
      </View>
    </Screen>
  );
}
