import { getLessonsForModule, getModuleBySlug } from '@devora/curriculum';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';
import { Badge, Card, EmptyState, ProgressBar, Screen, Text } from '@/components/ui';
import { moduleProgress } from '@/lib/progress';
import { useTranslation } from '@/i18n';
import { useProgressStore } from '@/stores/progress-store';

export default function ModuleScreen() {
  const { t, loc } = useTranslation();
  const { module: moduleSlug } = useLocalSearchParams<{ module: string }>();
  const mod = moduleSlug ? getModuleBySlug(moduleSlug) : undefined;
  const lessons = mod ? getLessonsForModule(mod.id) : [];
  const completed = useProgressStore((s) => s.lessons);
  const prog = mod ? moduleProgress(mod.id, completed) : undefined;

  if (!mod) {
    return (
      <>
        <Stack.Screen options={{ title: '' }} />
        <Screen>
          <EmptyState />
        </Screen>
      </>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: loc(mod.title) }} />
      <Screen scroll>
        <Badge label={`${t('learn.level')} ${mod.level}`} tone="primary" />
        <Text variant="title">{loc(mod.title)}</Text>
        <Text color="textSecondary">{loc(mod.summary)}</Text>

        {prog && prog.total > 0 ? (
          <View style={{ gap: 4 }}>
            <ProgressBar value={prog.percent / 100} tone={prog.done ? 'success' : 'primary'} />
            <Text variant="caption" color="textMuted">
              {prog.completed}/{prog.total} {t('learn.lessons')}
            </Text>
          </View>
        ) : null}

        {lessons.length === 0 ? (
          <EmptyState message={t('state.empty')} />
        ) : (
          lessons.map((lesson, index) => {
            const done = Boolean(completed[lesson.id]);
            return (
              <Card
                key={lesson.id}
                onPress={() =>
                  router.push({ pathname: '/lesson/[slug]', params: { slug: lesson.slug } })
                }
              >
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Text variant="label" color="textMuted">
                    {index + 1}
                  </Text>
                  {done ? <Badge label={`✓ ${t('learn.completed')}`} tone="success" /> : null}
                </View>
                <Text variant="heading">{loc(lesson.title)}</Text>
                <Text variant="caption" color="textMuted">
                  {lesson.estimatedMinutes} {t('learn.minutes')} · {lesson.difficulty}
                </Text>
              </Card>
            );
          })
        )}
      </Screen>
    </>
  );
}
