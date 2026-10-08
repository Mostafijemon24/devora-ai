import { MODULES, getLessonsForModule } from '@devora/curriculum';
import type { Module } from '@devora/shared';
import { router } from 'expo-router';
import { View } from 'react-native';
import { ScreenHeader } from '@/components/screen-header';
import { Badge, Card, Screen, Text } from '@/components/ui';
import { useTranslation } from '@/i18n';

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
  const { t, loc } = useTranslation();

  return (
    <Screen scroll>
      <ScreenHeader title={t('learn.roadmap')} subtitle={`${MODULES.length} ${t('learn.level')}s`} />

      {MODULES.map((mod) => {
        const lessonCount = getLessonsForModule(mod.id).length;
        // Phase 1 rule: Level 0 or any module with authored lessons is available.
        const available = mod.level === 0 || lessonCount > 0;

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
              {available ? (
                <Badge label={mod.difficulty} tone={difficultyTone(mod.difficulty)} />
              ) : (
                <Badge label={`🔒 ${t('learn.locked')}`} tone="neutral" />
              )}
            </View>
            <Text variant="heading">{loc(mod.title)}</Text>
            <Text color="textSecondary">{loc(mod.summary)}</Text>
            <Text variant="caption" color="textMuted">
              {t('learn.estimatedTime')}: {mod.estimatedMinutes} {t('learn.minutes')}
              {lessonCount > 0 ? ` · ${lessonCount} ${t('tab.learn').toLowerCase()}` : ''}
            </Text>
          </Card>
        );
      })}
    </Screen>
  );
}
