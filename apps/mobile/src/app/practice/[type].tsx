import { getExercisesByType, getLessonById } from '@devora/curriculum';
import type { Exercise } from '@devora/shared';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';
import { Badge, Card, EmptyState, Screen, Text } from '@/components/ui';
import { useTranslation, type StringKey } from '@/i18n';
import { useProgressStore } from '@/stores/progress-store';

const TITLE_KEY: Record<Exercise['type'], StringKey> = {
  coding: 'practice.coding',
  fix_the_bug: 'practice.debugging',
  predict_output: 'practice.output',
  fill_in_the_blank: 'practice.coding',
};

const EXERCISE_TYPES: Exercise['type'][] = [
  'coding',
  'fix_the_bug',
  'predict_output',
  'fill_in_the_blank',
];

export default function PracticeTypeScreen() {
  const { t, loc } = useTranslation();
  const { type } = useLocalSearchParams<{ type: string }>();
  const exerciseType = EXERCISE_TYPES.find((x) => x === type);
  const exercises = exerciseType ? getExercisesByType(exerciseType) : [];
  const solved = useProgressStore((s) => s.exercises);

  const titleKey: StringKey = exerciseType ? TITLE_KEY[exerciseType] : 'practice.title';

  return (
    <>
      <Stack.Screen options={{ title: t(titleKey) }} />
      <Screen scroll>
        {exercises.length === 0 ? (
          <EmptyState message={t('exercise.noExercises')} />
        ) : (
          exercises.map((ex) => {
            const lesson = getLessonById(ex.lessonId);
            const done = Boolean(solved[ex.id]);
            return (
              <Card
                key={ex.id}
                onPress={() => router.push({ pathname: '/exercise/[id]', params: { id: ex.id } })}
              >
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Badge label={ex.difficulty} tone="neutral" />
                  {done ? <Badge label={t('exercise.solved')} tone="success" /> : null}
                </View>
                <Text variant="heading">{loc(ex.prompt)}</Text>
                {lesson ? (
                  <Text variant="caption" color="textMuted">
                    {loc(lesson.title)}
                  </Text>
                ) : null}
              </Card>
            );
          })
        )}
      </Screen>
    </>
  );
}
