import { QUIZZES, getLessonById } from '@devora/curriculum';
import { Stack, router } from 'expo-router';
import { View } from 'react-native';
import { Badge, Card, EmptyState, Screen, Text } from '@/components/ui';
import { useTranslation } from '@/i18n';
import { useProgressStore } from '@/stores/progress-store';

export default function QuizzesScreen() {
  const { t, loc } = useTranslation();
  const quizRecords = useProgressStore((s) => s.quizzes);

  return (
    <>
      <Stack.Screen options={{ title: t('practice.quiz') }} />
      <Screen scroll>
        {QUIZZES.length === 0 ? (
          <EmptyState message={t('quiz.empty')} />
        ) : (
          QUIZZES.map((quiz) => {
            const lesson = getLessonById(quiz.lessonId);
            const record = quizRecords[quiz.id];
            return (
              <Card
                key={quiz.id}
                onPress={() => router.push({ pathname: '/quiz/[id]', params: { id: quiz.id } })}
              >
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Text variant="caption" color="textMuted">
                    {quiz.questions.length} {t('quiz.question')}
                  </Text>
                  {record ? (
                    <Badge
                      label={`${record.bestPercent}%`}
                      tone={record.passed ? 'success' : 'warning'}
                    />
                  ) : null}
                </View>
                <Text variant="heading">{lesson ? loc(lesson.title) : quiz.id}</Text>
              </Card>
            );
          })
        )}
      </Screen>
    </>
  );
}
