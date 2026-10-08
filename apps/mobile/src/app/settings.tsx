import { LANGUAGE_LABELS, type Language } from '@devora/shared';
import { Stack } from 'expo-router';
import { Pressable, View } from 'react-native';
import { Card, Screen, Text } from '@/components/ui';
import { useTranslation } from '@/i18n';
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
      </Screen>
    </>
  );
}
