import { getLessonsForModule, getModuleBySlug } from '@devora/curriculum';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import { Badge, Card, EmptyState, Screen, Text } from '@/components/ui';
import { useTranslation } from '@/i18n';

export default function ModuleScreen() {
  const { t, loc } = useTranslation();
  const { module: moduleSlug } = useLocalSearchParams<{ module: string }>();
  const mod = moduleSlug ? getModuleBySlug(moduleSlug) : undefined;
  const lessons = mod ? getLessonsForModule(mod.id) : [];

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

        {lessons.length === 0 ? (
          <EmptyState
            message={t('state.empty')}
          />
        ) : (
          lessons.map((lesson, index) => (
            <Card
              key={lesson.id}
              onPress={() =>
                router.push({ pathname: '/lesson/[slug]', params: { slug: lesson.slug } })
              }
            >
              <Text variant="label" color="textMuted">
                {index + 1}
              </Text>
              <Text variant="heading">{loc(lesson.title)}</Text>
              <Text variant="caption" color="textMuted">
                {lesson.estimatedMinutes} {t('learn.minutes')} · {lesson.difficulty}
              </Text>
            </Card>
          ))
        )}
      </Screen>
    </>
  );
}
