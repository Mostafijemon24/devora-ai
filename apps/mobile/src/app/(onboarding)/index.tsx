import { router } from 'expo-router';
import { View } from 'react-native';
import { Button, Card, LanguageToggle, Screen, Text } from '@/components/ui';
import { useTranslation } from '@/i18n';
import { useTheme } from '@/theme';

export default function OnboardingWelcomeScreen() {
  const theme = useTheme();
  const { t } = useTranslation();

  return (
    <Screen>
      <View style={{ flex: 1, justifyContent: 'center', gap: theme.spacing.lg }}>
        <View style={{ alignItems: 'center' }}>
          <LanguageToggle />
        </View>
        <Text variant="display" center>
          {t('onboarding.welcome')}
        </Text>
        <Card>
          <Text color="textSecondary" style={{ lineHeight: 22 }}>
            {t('onboarding.intro')}
          </Text>
        </Card>
        <Button
          label={t('onboarding.start')}
          fullWidth
          onPress={() => router.push('/(onboarding)/assessment')}
        />
      </View>
    </Screen>
  );
}
