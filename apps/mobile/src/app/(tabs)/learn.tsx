import { MODULES, getLessonsForModule } from '@devora/curriculum';
import type { Module } from '@devora/shared';
import { router } from 'expo-router';
import { View } from 'react-native';
import { ScreenHeader } from '@/components/screen-header';
import { Badge, Card, ProgressBar, Screen, Text } from '@/components/ui';
import { isModuleUnlocked, moduleProgress } from '@/lib/progress';
import { useTranslation } from '@/i18n';
import { useProgressStore } from '@/stores/progress-store';
import { useTheme } from '@/theme';

function difficultyTone(difficulty: Module['difficulty']) {
  switch (difficulty) {
    case 'beginner':
    case 'easy':
      return 'success' as const;
    case 'medium':
      return 'primary' as const;
    default:
      return 'warning' as const;
  }
}

export default function LearnScreen() {
  const theme = useTheme();
  const { t, loc } = useTranslation();
  const completed = useProgressStore((s) => s.lessons);

  return (
    <Screen scroll>
      <ScreenHeader title={t('learn.roadmap')} subtitle={`${MODULES.length} ${t('learn.level')}s`} />

      {MODULES.map((mod) => {
        const lessonCount = getLessonsForModule(mod.id).length;
        const hasLessons = lessonCount > 0;
        const unlocked = isModuleUnlocked(mod, completed);
        const available = unlocked && hasLessons;
        const prog = moduleProgress(mod.id, completed);

        return (
          <Card
            key={mod.id}
            onPress={
              available
                ? () => router.push({ pathname: '/learn/[module]', params: { module: mod.slug } })
                : undefined
            }
            disabled={!available}
            style={{ opacity: available ? 1 : 0.55 }}
          >
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <Badge label={`${t('learn.level')} ${mod.level}`} tone="primary" />
              {!unlocked ? (
                <Badge label={`🔒 ${t('learn.locked')}`} tone="neutral" />
              ) : prog.done ? (
                <Badge label={`✓ ${t('learn.completed')}`} tone="success" />
              ) : hasLessons ? (
                <Badge label={mod.difficulty} tone={difficultyTone(mod.difficulty)} />
              ) : (
                <Badge label={t('learn.soon')} tone="neutral" />
              )}
            </View>
            <Text variant="heading">{loc(mod.title)}</Text>
            <Text color="textSecondary">{loc(mod.summary)}</Text>

            {available ? (
              <View style={{ gap: theme.spacing.xs, marginTop: theme.spacing.xs }}>
                <ProgressBar value={prog.percent / 100} tone={prog.done ? 'success' : 'primary'} />
                <Text variant="caption" color="textMuted">
                  {prog.completed}/{prog.total} {t('learn.lessons')} · {mod.estimatedMinutes}{' '}
                  {t('learn.minutes')}
                </Text>
              </View>
            ) : (
              <Text variant="caption" color="textMuted">
                {t('learn.estimatedTime')}: {mod.estimatedMinutes} {t('learn.minutes')}
              </Text>
            )}
          </Card>
        );
      })}
    </Screen>
  );
}
