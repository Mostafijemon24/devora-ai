import { getQuiz } from '@devora/curriculum';
import type { Question } from '@devora/shared';
import { gradeQuiz, isCorrect, type QuestionResponse } from '@devora/shared';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, View } from 'react-native';
import {
  Badge,
  Button,
  Card,
  CodeBlock,
  EmptyState,
  Input,
  ProgressBar,
  Screen,
  Text,
} from '@/components/ui';
import { useTranslation } from '@/i18n';
import { useAuthStore } from '@/stores/auth-store';
import { useProgressStore } from '@/stores/progress-store';
import { useTheme } from '@/theme';

const CHOICE_TYPES: Question['type'][] = [
  'multiple_choice',
  'code_output',
  'predict_output',
  'find_the_bug',
];

export default function QuizScreen() {
  const theme = useTheme();
  const { t, loc } = useTranslation();
  const { id } = useLocalSearchParams<{ id: string }>();
  const quiz = id ? getQuiz(id) : undefined;
  const userId = useAuthStore((s) => s.session?.user.id);
  const recordQuiz = useProgressStore((s) => s.recordQuiz);

  const [index, setIndex] = useState(0);
  const [responses, setResponses] = useState<Record<string, QuestionResponse>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [finished, setFinished] = useState(false);
  const [xpEarned, setXpEarned] = useState(0);
  const recordedRef = useRef(false);

  const questions = quiz?.questions ?? [];
  const result = useMemo(() => gradeQuiz(questions, responses), [questions, responses]);

  useEffect(() => {
    if (finished && !recordedRef.current && userId && quiz) {
      recordedRef.current = true;
      recordQuiz(userId, { quizId: quiz.id, lessonId: quiz.lessonId, result }).then(setXpEarned);
    }
  }, [finished, userId, quiz, result, recordQuiz]);

  if (!quiz || questions.length === 0) {
    return (
      <>
        <Stack.Screen options={{ title: t('quiz.title') }} />
        <Screen>
          <EmptyState message={t('quiz.empty')} />
        </Screen>
      </>
    );
  }

  const total = questions.length;

  const restart = () => {
    setIndex(0);
    setResponses({});
    setChecked({});
    setFinished(false);
    setXpEarned(0);
    recordedRef.current = false;
  };

  // ---- Result screen -------------------------------------------------------
  if (finished) {
    const wrong = questions.filter((q) => result.incorrectQuestionIds.includes(q.id));
    return (
      <>
        <Stack.Screen options={{ title: t('quiz.result') }} />
        <Screen scroll>
          <Card elevated style={{ alignItems: 'center', gap: theme.spacing.sm }}>
            <Text variant="display">{result.percent}%</Text>
            <Badge
              label={result.passed ? t('quiz.passed') : t('quiz.failed')}
              tone={result.passed ? 'success' : 'warning'}
            />
            <Text color="textSecondary">
              {t('quiz.scoreLabel')}: {result.correct}/{result.total}
            </Text>
            {xpEarned > 0 ? (
              <Text color="success" weight="semibold">
                +{xpEarned} XP 🎉
              </Text>
            ) : null}
          </Card>

          {wrong.length > 0 ? (
            <>
              <Text variant="heading">{t('quiz.review')}</Text>
              {wrong.map((q) => (
                <Card key={q.id}>
                  <Text weight="semibold">{loc(q.prompt)}</Text>
                  <Text color="success">✓ {answerLabel(q, loc)}</Text>
                  <Text variant="caption" color="textMuted">
                    {loc(q.explanation)}
                  </Text>
                </Card>
              ))}
            </>
          ) : null}

          <Button label={t('quiz.retry')} variant="secondary" fullWidth onPress={restart} />
          <Button label={t('quiz.backToLesson')} fullWidth onPress={() => router.back()} />
        </Screen>
      </>
    );
  }

  // ---- Question screen -----------------------------------------------------
  const question = questions[index];
  if (!question) return null;

  const response = responses[question.id];
  const isChecked = Boolean(checked[question.id]);
  const answeredCorrectly = isCorrect(question, response);
  const hasResponse =
    response !== undefined && !(typeof response === 'string' && response.trim() === '');
  const isLast = index === total - 1;

  const setResponse = (value: QuestionResponse) =>
    setResponses((prev) => ({ ...prev, [question.id]: value }));

  const choice = CHOICE_TYPES.includes(question.type);
  const trueFalse = question.type === 'true_false';
  const fillIn = !choice && !trueFalse;

  const optionStyle = (selected: boolean, isAnswer: boolean) => {
    let borderColor = theme.colors.border;
    let backgroundColor = theme.colors.surface;
    if (isChecked) {
      if (isAnswer) {
        borderColor = theme.colors.success;
        backgroundColor = `${theme.colors.success}22`;
      } else if (selected) {
        borderColor = theme.colors.danger;
        backgroundColor = `${theme.colors.danger}22`;
      }
    } else if (selected) {
      borderColor = theme.colors.primary;
      backgroundColor = theme.colors.primarySoft;
    }
    return {
      borderWidth: 1,
      borderColor,
      backgroundColor,
      borderRadius: theme.radius.md,
      padding: theme.spacing.md,
    };
  };

  return (
    <>
      <Stack.Screen options={{ title: t('quiz.title') }} />
      <Screen scroll>
        <View style={{ gap: theme.spacing.xs }}>
          <Text variant="label" color="textSecondary">
            {t('quiz.question')} {index + 1} {t('quiz.of')} {total}
          </Text>
          <ProgressBar value={(index + 1) / total} />
        </View>

        <Text variant="heading">{loc(question.prompt)}</Text>
        {question.code ? <CodeBlock code={question.code} /> : null}

        {/* Choice-based options */}
        {choice
          ? question.options.map((opt, i) => {
              const selected = response === i;
              return (
                <Pressable
                  key={i}
                  disabled={isChecked}
                  onPress={() => setResponse(i)}
                  style={optionStyle(selected, i === question.answer)}
                >
                  <Text>{loc(opt)}</Text>
                </Pressable>
              );
            })
          : null}

        {/* True / false */}
        {trueFalse
          ? ([
              { label: t('quiz.true'), val: true },
              { label: t('quiz.false'), val: false },
            ] as const).map(({ label, val }) => {
              const selected = response === val;
              return (
                <Pressable
                  key={label}
                  disabled={isChecked}
                  onPress={() => setResponse(val)}
                  style={optionStyle(selected, question.answer === val)}
                >
                  <Text>{label}</Text>
                </Pressable>
              );
            })
          : null}

        {/* Fill in the blank */}
        {fillIn ? (
          <Input
            placeholder={t('quiz.answerPlaceholder')}
            autoCapitalize="none"
            autoCorrect={false}
            editable={!isChecked}
            value={typeof response === 'string' ? response : ''}
            onChangeText={setResponse}
          />
        ) : null}

        {/* Feedback after checking */}
        {isChecked ? (
          <Card
            style={{
              borderColor: answeredCorrectly ? theme.colors.success : theme.colors.danger,
            }}
          >
            <Text color={answeredCorrectly ? 'success' : 'danger'} weight="semibold">
              {answeredCorrectly ? t('quiz.correct') : t('quiz.incorrect')}
            </Text>
            {!answeredCorrectly ? (
              <Text color="success">✓ {answerLabel(question, loc)}</Text>
            ) : null}
            <Text variant="label" color="textSecondary">
              {t('quiz.explanation')}
            </Text>
            <Text style={{ lineHeight: 22 }}>{loc(question.explanation)}</Text>
          </Card>
        ) : null}

        {/* Action */}
        {!isChecked ? (
          <Button
            label={t('quiz.check')}
            fullWidth
            disabled={!hasResponse}
            onPress={() => setChecked((prev) => ({ ...prev, [question.id]: true }))}
          />
        ) : (
          <Button
            label={isLast ? t('quiz.seeResults') : t('quiz.next')}
            fullWidth
            onPress={() => (isLast ? setFinished(true) : setIndex((i) => i + 1))}
          />
        )}
      </Screen>
    </>
  );
}

function answerLabel(
  question: Question,
  loc: (text: { bn: string; en: string }) => string,
): string {
  const { answer } = question;
  if (typeof answer === 'boolean') return answer ? 'True' : 'False';
  if (typeof answer === 'number') {
    const opt = question.options[answer];
    return opt ? loc(opt) : String(answer);
  }
  return answer;
}
