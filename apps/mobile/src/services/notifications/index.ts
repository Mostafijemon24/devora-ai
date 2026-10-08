import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

/**
 * On-device (backendless) local notification scheduling for study reminders.
 * No remote push, no server, no secrets — everything is scheduled locally by
 * the OS. This is the production approach while the backend is deferred.
 */

const CHANNEL_ID = 'daily-reminder';

// Show reminders while the app is foregrounded too.
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

async function ensureAndroidChannel(): Promise<void> {
  if (Platform.OS !== 'android') return;
  await Notifications.setNotificationChannelAsync(CHANNEL_ID, {
    name: 'Study reminders',
    importance: Notifications.AndroidImportance.DEFAULT,
    lightColor: '#208AEF',
  });
}

/** Requests notification permission. Returns true if granted. */
export async function requestNotificationPermission(): Promise<boolean> {
  const current = await Notifications.getPermissionsAsync();
  if (current.granted) return true;
  if (!current.canAskAgain) return false;
  const next = await Notifications.requestPermissionsAsync();
  return next.granted;
}

export interface ReminderContent {
  title: string;
  body: string;
}

/**
 * Cancels any existing reminder and schedules a single daily repeating one.
 * Assumes permission is already granted and (on Android) the channel exists.
 */
export async function scheduleDailyReminder(
  hour: number,
  minute: number,
  content: ReminderContent,
): Promise<void> {
  await ensureAndroidChannel();
  await Notifications.cancelAllScheduledNotificationsAsync();
  await Notifications.scheduleNotificationAsync({
    content: {
      title: content.title,
      body: content.body,
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DAILY,
      hour,
      minute,
      ...(Platform.OS === 'android' ? { channelId: CHANNEL_ID } : {}),
    },
  });
}

/** Cancels all scheduled reminders. */
export async function cancelAllReminders(): Promise<void> {
  await Notifications.cancelAllScheduledNotificationsAsync();
}
