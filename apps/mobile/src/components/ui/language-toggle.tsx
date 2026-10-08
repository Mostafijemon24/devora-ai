import { LANGUAGE_LABELS, type Language } from '@devora/shared';
import { Pressable, View } from 'react-native';
import { useTheme } from '@/theme';
import { useTranslation } from '@/i18n';
import { Text } from './text';

const LANGS: Language[] = ['bn', 'en'];

/** Globally-available বাংলা | English switch (Section 4). */
export function LanguageToggle() {
  const theme = useTheme();
  const { language, setLanguage } = useTranslation();

  return (
    <View
      style={{
        flexDirection: 'row',
        backgroundColor: theme.colors.primarySoft,
        borderRadius: theme.radius.full,
        padding: 3,
      }}
    >
      {LANGS.map((lang) => {
        const active = lang === language;
        return (
          <Pressable
            key={lang}
            onPress={() => setLanguage(lang)}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            style={{
              paddingVertical: theme.spacing.xs,
              paddingHorizontal: theme.spacing.md,
              borderRadius: theme.radius.full,
              backgroundColor: active ? theme.colors.primary : 'transparent',
            }}
          >
            <Text
              variant="label"
              weight="semibold"
              style={{ color: active ? theme.colors.primaryText : theme.colors.textSecondary }}
            >
              {LANGUAGE_LABELS[lang]}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
