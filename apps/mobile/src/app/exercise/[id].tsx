import { getExercise, getLessonById } from '@devora/curriculum';
import { checkExercise } from '@devora/shared';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { TextInput, View } from 'react-native';
import {
  Badge,
  Button,
  Card,
  CodeBlock,
  EmptyState,
  Input,
  Screen,
  Text,
} from '@/components/ui';
import { useTranslation } from '@/i18n';
import { useAuthStore } from '@/stores/auth-store';
import { useMentorStore } from '@/stores/mentor-store';
import { useProgressStore } from '@/stores/progress-store';
import { useTheme } from '@/theme';

type CheckState = 'idle' | 'correct' | 'incorrect';

export default function ExerciseScreen() {
  const theme = useTheme();
  const { t, loc } = useTranslation();
  const { id } = useLocalSearchParams<{ id: string }>();
  const exercise = id ? getExercise(id) : undefined;
  const lesson = exercise ? getLessonById(exercise.lessonId) : undefined;

  const userId = useAuthStore((s) => s.session?.user.id);
  const exercises = useProgressStore((s) => s.exercises);
  const completeExercise = useProgressStore((s) => s.completeExercise);
  const setMentorMode = useMentorStore((s) => s.setMode);
  const setMentorHints = useMentorStore((s) => s.setHints);

  const isCodeType = exercise?.type === 'coding' || exercise?.type === 'fix_the_bug';
  const [value, setValue] = useState(exercise?.starterCode ?? '');
  const [revealedHints, setRevealedHints] = useState(0);
  const [showSolution, setShowSolution] = useState(false);
  const [check, setCheck] = useState<CheckState>('idle');

  if (!exercise) {
    return (
      <>
        <Stack.Screen options={{ title: t('exercise.title') }} />
        <Screen>
          <EmptyState message={t('exercise.empty')} />
        </Screen>
      </>
    );
  }

  const alreadySolved = Boolean(exercises[exercise.id]);
  const totalHints = exercise.hints.length;
  const canHint = revealedHints < totalHints;

  const onCheck = async () => {
    const ok = checkExercise(exercise, value);
    setCheck(ok ? 'correct' : 'incorrect');
    if (ok && userId && !alreadySolved) {
      await completeExercise(userId, exercise.id);
    }
  };

  const onReset = () => {
    setValue(exercise.starterCode);
    setCheck('idle');
  };

  return (
    <>
      <Stack.Screen options={{ title: t('exercise.title') }} />
      <Screen scroll>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Badge label={exercise.type.replace(/_/g, ' ')} tone="primary" />
          {alreadySolved ? <Badge label={t('exercise.solved')} tone="success" /> : null}
        </View>

        <Text variant="heading">{loc(exercise.prompt)}</Text>

        {lesson ? (
          <Card onPress={() => router.push({ pathname: '/lesson/[slug]', params: { slug: lesson.slug } })}>
            <Text variant="label" color="textSecondary">
              {t('exercise.openLesson')}
            </Text>
            <Text weight="semibold">{loc(lesson.title)}</Text>
          </Card>
        ) : null}

        {/* Code / answer input */}
        {isCodeType ? (
          <View style={{ gap: theme.spacing.xs }}>
            <Text variant="label" color="textSecondary">
              {t('exercise.yourCode')}
            </Text>
            <TextInput
              value={value}
              onChangeText={(text) => {
                setValue(text);
                setCheck('idle');
              }}
              multiline
              autoCapitalize="none"
              autoCorrect={false}
              spellCheck={false}
              textAlignVertical="top"
              style={{
                minHeight: 160,
                borderWidth: 1,
                borderColor: theme.colors.border,
                borderRadius: theme.radius.md,
                padding: theme.spacing.md,
                color: theme.colors.text,
                backgroundColor: theme.colors.surfaceElevated,
                fontFamily: theme.fonts.mono,
                fontSize: theme.fontSize.sm,
              }}
            />
          </View>
        ) : (
          <Input
            label={t('exercise.yourAnswer')}
            value={value}
            autoCapitalize="none"
            autoCorrect={false}
            onChangeText={(text) => {
              setValue(text);
              setCheck('idle');
            }}
          />
        )}

        {/* Feedback */}
        {check === 'correct' ? (
          <Card style={{ borderColor: theme.colors.success }}>
            <Text color="success" weight="semibold">
              {t('exercise.correct')}
            </Text>
          </Card>
        ) : check === 'incorrect' ? (
          <Card style={{ borderColor: theme.colors.danger }}>
            <Text color="danger" weight="semibold">
              {t('exercise.incorrect')}
            </Text>
          </Card>
        ) : null}

        {/* Hint ladder (Section 8) — revealed one at a time, never the answer. */}
        {revealedHints > 0 ? (
          <Card>
            {exercise.hints.slice(0, revealedHints).map((hint, i) => (
              <View key={i} style={{ gap: 2 }}>
                <Text variant="label" color="primary">
                  {t('exercise.hintLabel')} {i + 1}
                </Text>
                <Text style={{ lineHeight: 22 }}>{loc(hint)}</Text>
              </View>
            ))}
          </Card>
        ) : null}

        {/* Revealed solution (only on explicit request) */}
        {showSolution ? (
          <View style={{ gap: theme.spacing.xs }}>
            <Text variant="label" color="textSecondary">
              {t('exercise.solution')}
            </Text>
            <CodeBlock code={exercise.solution} />
          </View>
        ) : null}

        {/* Actions */}
        <Button label={t('exercise.check')} fullWidth onPress={onCheck} />

        <View style={{ flexDirection: 'row', gap: theme.spacing.sm }}>
          {totalHints > 0 ? (
            <Button
              label={canHint ? t('exercise.hint') : t('exercise.noMoreHints')}
              variant="secondary"
              disabled={!canHint}
              style={{ flex: 1 }}
              onPress={() => setRevealedHints((n) => Math.min(totalHints, n + 1))}
            />
          ) : null}
          <Button
            label={t('exercise.reset')}
            variant="ghost"
            style={{ flex: 1 }}
            onPress={onReset}
          />
        </View>

        {/* Solution only after at least one hint was used, to protect the hint ladder. */}
        {!showSolution && revealedHints >= totalHints ? (
          <Button
            label={t('exercise.showSolution')}
            variant="ghost"
            fullWidth
            onPress={() => setShowSolution(true)}
          />
        ) : null}

        {isCodeType ? (
          <Button
            label={`🤖 ${t('mentor.reviewMyCode')}`}
            variant="secondary"
            fullWidth
            onPress={() => {
              setMentorMode('code_reviewer');
              setMentorHints({ currentCode: value });
              router.push('/mentor');
            }}
          />
        ) : null}
      </Screen>
    </>
  );
}
