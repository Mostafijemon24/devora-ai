import { getExercise, getLessonBySlug } from '@devora/curriculum';
import type { LocalizedText } from '@devora/shared';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';
import { Badge, Button, Card, CodeBlock, EmptyState, Screen, Text } from '@/components/ui';
import { nextLessonInModule } from '@/lib/progress';
import { useTranslation } from '@/i18n';
import { useAuthStore } from '@/stores/auth-store';
import { useMentorStore } from '@/stores/mentor-store';
import { useProgressStore } from '@/stores/progress-store';
import { useTheme } from '@/theme';

function Section({ emoji, title, body }: { emoji: string; title: string; body: string }) {
  const theme = useTheme();
  return (
    <View style={{ gap: theme.spacing.xs }}>
      <Text variant="label" color="primary">
        {emoji} {title}
      </Text>
      <Text style={{ lineHeight: 22 }}>{body}</Text>
    </View>
  );
}

export default function LessonScreen() {
  const theme = useTheme();
  const { t, loc, language } = useTranslation();
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const lesson = slug ? getLessonBySlug(slug) : undefined;
  const userId = useAuthStore((s) => s.session?.user.id);
  const completedMap = useProgressStore((s) => s.lessons);
  const completeLesson = useProgressStore((s) => s.completeLesson);
  const quizzes = useProgressStore((s) => s.quizzes);
  const solvedExercises = useProgressStore((s) => s.exercises);
  const setMentorMode = useMentorStore((s) => s.setMode);
  const setMentorHints = useMentorStore((s) => s.setHints);

  const askMentor = () => {
    if (!lesson) return;
    setMentorMode('teacher');
    setMentorHints({ currentLessonSlug: lesson.slug });
    router.push('/mentor');
  };

  const lessonExercises = (lesson?.exerciseIds ?? [])
    .map((exId) => getExercise(exId))
    .filter((e): e is NonNullable<typeof e> => Boolean(e));

  const isCompleted = lesson ? Boolean(completedMap[lesson.id]) : false;
  const next = lesson ? nextLessonInModule(lesson) : undefined;
  const quizId = lesson?.quizId;
  const quizPassed = quizId ? Boolean(quizzes[quizId]?.passed) : false;

  const onComplete = async () => {
    if (!lesson || !userId) return;
    await completeLesson(userId, lesson.id);
    if (next) {
      router.replace({ pathname: '/lesson/[slug]', params: { slug: next.slug } });
    } else {
      router.back();
    }
  };

  const goNext = () => {
    if (next) {
      router.replace({ pathname: '/lesson/[slug]', params: { slug: next.slug } });
    } else {
      router.back();
    }
  };

  if (!lesson) {
    return (
      <>
        <Stack.Screen options={{ title: '' }} />
        <Screen>
          <EmptyState />
        </Screen>
      </>
    );
  }

  const c = lesson.content;
  const labels =
    language === 'bn'
      ? {
          what: 'এটা কী?',
          why: 'কেন দরকার?',
          analogy: 'বাস্তব উদাহরণ',
          syntax: 'সিনট্যাক্স',
          basic: 'সাধারণ উদাহরণ',
          practical: 'ব্যবহারিক উদাহরণ',
          mistakes: 'সাধারণ ভুল',
        }
      : {
          what: 'What is it?',
          why: 'Why do we need it?',
          analogy: 'Real-world analogy',
          syntax: 'Syntax',
          basic: 'Basic example',
          practical: 'Practical example',
          mistakes: 'Common mistakes',
        };

  return (
    <>
      <Stack.Screen options={{ title: loc(lesson.title) }} />
      <Screen scroll>
        <View style={{ flexDirection: 'row', gap: theme.spacing.sm }}>
          <Badge label={`${t('learn.estimatedTime')}: ${lesson.estimatedMinutes} ${t('learn.minutes')}`} tone="neutral" />
          <Badge label={lesson.difficulty} tone="primary" />
        </View>

        <Text variant="title">{loc(lesson.title)}</Text>

        <Card>
          <Section emoji="📘" title={labels.what} body={loc(c.definition)} />
        </Card>
        <Card>
          <Section emoji="🎯" title={labels.why} body={loc(c.motivation)} />
        </Card>
        <Card>
          <Section emoji="🧠" title={labels.analogy} body={loc(c.analogy)} />
        </Card>

        {c.syntax ? (
          <View style={{ gap: theme.spacing.xs }}>
            <Text variant="label" color="primary">
              ⌨️ {labels.syntax}
            </Text>
            <CodeBlock code={c.syntax} />
          </View>
        ) : null}

        {c.basicExample ? (
          <View style={{ gap: theme.spacing.xs }}>
            <Text variant="label" color="primary">
              ✨ {labels.basic}
            </Text>
            <CodeBlock code={c.basicExample} language="javascript" />
          </View>
        ) : null}

        {c.practicalExample ? (
          <View style={{ gap: theme.spacing.xs }}>
            <Text variant="label" color="primary">
              🛠️ {labels.practical}
            </Text>
            <CodeBlock code={c.practicalExample} language="javascript" />
          </View>
        ) : null}

        {c.commonMistakes.length > 0 ? (
          <Card>
            <Text variant="label" color="danger">
              ⚠️ {labels.mistakes}
            </Text>
            {c.commonMistakes.map((m: LocalizedText, i: number) => (
              <Text key={i} style={{ lineHeight: 22 }}>
                • {loc(m)}
              </Text>
            ))}
          </Card>
        ) : null}

        <Button
          label={`🤖 ${t('mentor.askAboutLesson')}`}
          variant="secondary"
          fullWidth
          onPress={askMentor}
        />

        {lessonExercises.length > 0 ? (
          <View style={{ gap: theme.spacing.xs, marginTop: theme.spacing.sm }}>
            <Text variant="label" color="primary">
              🏋️ {t('practice.title')}
            </Text>
            {lessonExercises.map((ex) => (
              <Card
                key={ex.id}
                onPress={() => router.push({ pathname: '/exercise/[id]', params: { id: ex.id } })}
              >
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Text weight="semibold" style={{ flex: 1 }}>
                    {loc(ex.prompt)}
                  </Text>
                  {solvedExercises[ex.id] ? <Badge label={t('exercise.solved')} tone="success" /> : null}
                </View>
              </Card>
            ))}
          </View>
        ) : null}

        <Card elevated style={{ marginTop: theme.spacing.md }}>
          {quizId ? (
            <>
              {quizPassed ? (
                <Text color="success" weight="semibold">
                  {t('lesson.quizPassed')}
                </Text>
              ) : null}
              <Button
                label={quizPassed ? t('lesson.retakeQuiz') : t('lesson.takeQuiz')}
                variant={quizPassed ? 'secondary' : 'primary'}
                fullWidth
                onPress={() => router.push({ pathname: '/quiz/[id]', params: { id: quizId } })}
              />
            </>
          ) : null}

          {isCompleted ? (
            <>
              <Text color="success" weight="semibold">
                {t('lesson.completedBadge')}
              </Text>
              <Button
                label={next ? t('lesson.next') : t('lesson.finishModule')}
                variant="secondary"
                fullWidth
                onPress={goNext}
              />
            </>
          ) : (
            <Button label={t('lesson.markComplete')} fullWidth onPress={onComplete} />
          )}
        </Card>
      </Screen>
    </>
  );
}
