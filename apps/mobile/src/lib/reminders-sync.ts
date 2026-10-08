import type { Language } from '@devora/shared';
import { translate } from '@/i18n/strings';
import {
  cancelAllReminders,
  requestNotificationPermission,
  scheduleDailyReminder,
  type ReminderContent,
} from '@/services/notifications';
import { useSettingsStore } from '@/stores/settings-store';

function reminderContent(language: Language): ReminderContent {
  return {
    title: translate('reminder.title', language),
    body: translate('reminder.body', language),
  };
}

/**
 * Reconciles OS-scheduled reminders with the current settings.
 * - Disabled → cancel everything.
 * - Enabled but permission refused → flip the setting off and cancel.
 * - Enabled + permitted → schedule the daily reminder at the chosen time.
 * Returns true when a reminder ends up scheduled.
 */
export async function syncReminders(): Promise<boolean> {
  const { notificationsEnabled, reminderHour, reminderMinute, language } =
    useSettingsStore.getState();

  if (!notificationsEnabled) {
    await cancelAllReminders();
    return false;
  }

  const granted = await requestNotificationPermission();
  if (!granted) {
    useSettingsStore.getState().setNotificationsEnabled(false);
    await cancelAllReminders();
    return false;
  }

  await scheduleDailyReminder(reminderHour, reminderMinute, reminderContent(language));
  return true;
}
