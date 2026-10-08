import { LANGUAGE_LABELS, formatReminderTime, type Language } from '@devora/shared';
import { Stack, router } from 'expo-router';
import { Pressable, Switch, View } from 'react-native';
import { Button, Card, Screen, Text } from '@/components/ui';
import { useTranslation } from '@/i18n';
import { syncReminders } from '@/lib/reminders-sync';
import { useAuthStore } from '@/stores/auth-store';
import { useNetworkStore } from '@/stores/network-store';
import { useSettingsStore, type ThemeMode } from '@/stores/settings-store';
import { useTheme } from '@/theme';

const REMINDER_PRESETS: { hour: number; minute: number }[] = [
  { hour: 9, minute: 0 },
  { hour: 13, minute: 0 },
  { hour: 19, minute: 0 },
  { hour: 21, minute: 0 },
];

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
  const isAdmin = session?.user.role === 'admin';
  const online = useNetworkStore((s) => s.online);
  const notificationsEnabled = useSettingsStore((s) => s.notificationsEnabled);
  const reminderHour = useSettingsStore((s) => s.reminderHour);
  const reminderMinute = useSettingsStore((s) => s.reminderMinute);
  const setNotificationsEnabled = useSettingsStore((s) => s.setNotificationsEnabled);
  const setReminderTime = useSettingsStore((s) => s.setReminderTime);
  const theme = useTheme();

  const onLogout = async () => {
    router.back();
    await logout();
  };

  const onToggleReminders = (value: boolean) => {
    setNotificationsEnabled(value);
    void syncReminders();
  };

  const onPickTime = (hour: number, minute: number) => {
    setReminderTime(hour, minute);
    if (notificationsEnabled) void syncReminders();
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

        <View style={{ gap: 8 }}>
          <Text variant="label" color="textSecondary">
            {t('settings.reminders')}
          </Text>
          <Card>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <Text style={{ flex: 1, paddingRight: theme.spacing.md }}>
                {t('settings.reminders.enable')}
              </Text>
              <Switch
                value={notificationsEnabled}
                onValueChange={onToggleReminders}
                trackColor={{ true: theme.colors.primary }}
              />
            </View>
            <Text variant="caption" color="textMuted">
              {t('settings.reminders.desc')}
            </Text>

            {notificationsEnabled ? (
              <View style={{ marginTop: theme.spacing.md, gap: 8 }}>
                <Text variant="label" color="textSecondary">
                  {t('settings.reminders.time')}
                </Text>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                  {REMINDER_PRESETS.map((preset) => {
                    const selected =
                      preset.hour === reminderHour && preset.minute === reminderMinute;
                    return (
                      <Pressable
                        key={formatReminderTime(preset.hour, preset.minute)}
                        onPress={() => onPickTime(preset.hour, preset.minute)}
                        accessibilityRole="radio"
                        accessibilityState={{ selected }}
                        style={{
                          paddingVertical: theme.spacing.sm,
                          paddingHorizontal: theme.spacing.md,
                          borderRadius: theme.radius.md,
                          borderWidth: 1,
                          borderColor: selected ? theme.colors.primary : theme.colors.border,
                          backgroundColor: selected
                            ? theme.colors.primarySoft
                            : theme.colors.surface,
                        }}
                      >
                        <Text
                          weight={selected ? 'semibold' : 'regular'}
                          style={{ color: selected ? theme.colors.primary : theme.colors.text }}
                        >
                          {formatReminderTime(preset.hour, preset.minute)}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
              </View>
            ) : null}
          </Card>
        </View>

        {isAdmin ? (
          <View style={{ gap: 8 }}>
            <Text variant="label" color="textSecondary">
              {t('admin.title')}
            </Text>
            <Card>
              <Pressable
                onPress={() => router.push('/admin')}
                accessibilityRole="button"
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <View style={{ flex: 1, paddingRight: theme.spacing.md, gap: 2 }}>
                  <Text weight="semibold">{t('admin.open')}</Text>
                  <Text variant="caption" color="textMuted">
                    {t('admin.subtitle')}
                  </Text>
                </View>
                <Text style={{ color: theme.colors.textMuted }}>›</Text>
              </Pressable>
            </Card>
          </View>
        ) : null}
      </Screen>
    </>
  );
}
