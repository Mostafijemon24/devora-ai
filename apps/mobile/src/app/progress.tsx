import { SKILLS } from '@devora/curriculum';
import { levelFromXp } from '@devora/shared';
import { Stack } from 'expo-router';
import { View } from 'react-native';
import { Badge, Card, ProgressBar, Screen, Text } from '@/components/ui';
import { TOTAL_LESSONS, skillMastery } from '@/lib/progress';
import { useTranslation } from '@/i18n';
import { useProgressStore } from '@/stores/progress-store';
import { useTheme } from '@/theme';

export default function ProgressScreen() {
  const theme = useTheme();
  const { t, loc } = useTranslation();
  const lessons = useProgressStore((s) => s.lessons);
  const xp = useProgressStore((s) => s.xp);
  const streak = useProgressStore((s) => s.streak);

  const level = levelFromXp(xp);
  const lessonsDone = Object.keys(lessons).length;

  return (
    <>
      <Stack.Screen options={{ title: t('progress.title') }} />
      <Screen scroll>
        <View style={{ flexDirection: 'row', gap: theme.spacing.md }}>
          <Card style={{ flex: 1 }}>
            <Text variant="label" color="textSecondary">
              {t('progress.level')}
            </Text>
            <Text variant="display">{level}</Text>
            <Text variant="caption" color="textMuted">
              {xp} {t('progress.xp')}
            </Text>
          </Card>
          <Card style={{ flex: 1 }}>
            <Text variant="label" color="textSecondary">
              {t('home.streak')}
            </Text>
            <Text variant="display">🔥 {streak.current}</Text>
            <Text variant="caption" color="textMuted">
              {t('progress.longestStreak')}: {streak.longest}
            </Text>
          </Card>
        </View>

        <Card>
          <Text variant="label" color="textSecondary">
            {t('progress.lessonsDone')}
          </Text>
          <Text variant="title">
            {lessonsDone}/{TOTAL_LESSONS}
          </Text>
          <ProgressBar value={TOTAL_LESSONS ? lessonsDone / TOTAL_LESSONS : 0} />
        </Card>

        <Text variant="heading" style={{ marginTop: theme.spacing.sm }}>
          {t('progress.mastery')}
        </Text>

        {SKILLS.map((skill) => {
          const m = skillMastery(skill.id, lessons);
          if (m.total === 0) return null;
          return (
            <Card key={skill.id}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text weight="semibold">{loc(skill.name)}</Text>
                <Badge
                  label={`${m.percent}%`}
                  tone={m.done ? 'success' : m.percent > 0 ? 'primary' : 'neutral'}
                />
              </View>
              <ProgressBar value={m.percent / 100} tone={m.done ? 'success' : 'primary'} />
              <Text variant="caption" color="textMuted">
                {m.completed}/{m.total} {t('learn.lessons')}
              </Text>
            </Card>
          );
        })}
      </Screen>
    </>
  );
}
