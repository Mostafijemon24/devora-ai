import { LANGUAGE_LABELS, type Language } from '@devora/shared';
import { Stack, router } from 'expo-router';
import { Pressable, View } from 'react-native';
import { Button, Card, Screen, Text } from '@/components/ui';
import { useTranslation } from '@/i18n';
import { useAuthStore } from '@/stores/auth-store';
import { useNetworkStore } from '@/stores/network-store';
import { useSettingsStore, type ThemeMode } from '@/stores/settings-store';
import { useTheme } from '@/theme';

function OptionRow({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  const theme = useTheme();
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: theme.spacing.md,
      }}
    >
      <Text weight={selected ? 'semibold' : 'regular'}>{label}</Text>
      <Text style={{ color: selected ? theme.colors.primary : theme.colors.textMuted }}>
        {selected ? '●' : '○'}
      </Text>
    </Pressable>
  );
}

export default function SettingsScreen() {
  const { t } = useTranslation();
  const language = useSettingsStore((s) => s.language);
  const setLanguage = useSettingsStore((s) => s.setLanguage);
  const themeMode = useSettingsStore((s) => s.themeMode);
  const setThemeMode = useSettingsStore((s) => s.setThemeMode);
  const session = useAuthStore((s) => s.session);
  const logout = useAuthStore((s) => s.logout);
  const online = useNetworkStore((s) => s.online);
  const theme = useTheme();

  const onLogout = async () => {
    router.back();
    await logout();
  };

  const languages: Language[] = ['bn', 'en'];
  const themeModes: { mode: ThemeMode; label: string }[] = [
    { mode: 'light', label: t('settings.theme.light') },
    { mode: 'dark', label: t('settings.theme.dark') },
    { mode: 'system', label: t('settings.theme.system') },
  ];

  return (
    <>
      <Stack.Screen options={{ title: t('settings.title') }} />
      <Screen scroll>
        {session ? (
          <Card>
            <Text variant="label" color="textSecondary">
              {t('auth.email')}
            </Text>
            <Text weight="semibold">{session.user.email}</Text>
            <View style={{ marginTop: 8 }}>
              <Button label={t('auth.logout')} variant="danger" onPress={onLogout} />
            </View>
          </Card>
        ) : null}

        <View style={{ gap: 8 }}>
          <Text variant="label" color="textSecondary">
            {t('settings.language')}
          </Text>
          <Card>
            {languages.map((lang) => (
              <OptionRow
                key={lang}
                label={LANGUAGE_LABELS[lang]}
                selected={language === lang}
                onPress={() => setLanguage(lang)}
              />
            ))}
          </Card>
        </View>

        <View style={{ gap: 8 }}>
          <Text variant="label" color="textSecondary">
            {t('settings.theme')}
          </Text>
          <Card>
            {themeModes.map((tm) => (
              <OptionRow
                key={tm.mode}
                label={tm.label}
                selected={themeMode === tm.mode}
                onPress={() => setThemeMode(tm.mode)}
              />
            ))}
          </Card>
        </View>

        <View style={{ gap: 8 }}>
          <Text variant="label" color="textSecondary">
            {t('offline.title')}
          </Text>
          <Card>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <Text>{t('offline.status')}</Text>
              <Text
                weight="semibold"
                style={{ color: online ? theme.colors.success : theme.colors.warning }}
              >
                {online ? t('offline.online') : t('offline.offlineLabel')}
              </Text>
            </View>
            <Text variant="caption" color="textMuted">
              {t('offline.contentReady')}
            </Text>
          </Card>
        </View>
      </Screen>
    </>
  );
}
