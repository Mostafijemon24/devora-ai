import { QUIZZES, getExercisesByType } from '@devora/curriculum';
import type { Exercise } from '@devora/shared';
import { type Href, router } from 'expo-router';
import { View } from 'react-native';
import { ScreenHeader } from '@/components/screen-header';
import { Badge, Card, Screen, Text } from '@/components/ui';
import { useTranslation, type StringKey } from '@/i18n';
import { useProgressStore } from '@/stores/progress-store';
import { useTheme } from '@/theme';

interface Category {
  key: StringKey;
  emoji: string;
  /** How many items exist. */
  total: number;
  /** How many the learner has completed. */
  done: number;
  href?: Href;
}

export default function PracticeScreen() {
  const theme = useTheme();
  const { t } = useTranslation();
  const solvedExercises = useProgressStore((s) => s.exercises);
  const quizRecords = useProgressStore((s) => s.quizzes);

  const countSolved = (type: Exercise['type']) =>
    getExercisesByType(type).filter((e) => solvedExercises[e.id]).length;

  const quizzesPassed = QUIZZES.filter((q) => quizRecords[q.id]?.passed).length;

  const categories: Category[] = [
    {
      key: 'practice.quiz',
      emoji: '❓',
      total: QUIZZES.length,
      done: quizzesPassed,
      href: '/practice/quizzes',
    },
    {
      key: 'practice.coding',
      emoji: '💻',
      total: getExercisesByType('coding').length,
      done: countSolved('coding'),
      href: { pathname: '/practice/[type]', params: { type: 'coding' } },
    },
    {
      key: 'practice.debugging',
      emoji: '🐞',
      total: getExercisesByType('fix_the_bug').length,
      done: countSolved('fix_the_bug'),
      href: { pathname: '/practice/[type]', params: { type: 'fix_the_bug' } },
    },
    { key: 'practice.output', emoji: '🔮', total: 0, done: 0 },
    { key: 'practice.interview', emoji: '🎤', total: 0, done: 0 },
    { key: 'practice.flashcards', emoji: '🗂️', total: 0, done: 0 },
  ];

  const unitFor = (key: StringKey) =>
    key === 'practice.quiz' ? t('practice.quizzes') : t('practice.challenges');

  return (
    <Screen scroll>
      <ScreenHeader title={t('practice.title')} subtitle={t('practice.subtitle')} />
      {categories.map((cat) => {
        const available = cat.total > 0 && Boolean(cat.href);
        return (
          <Card
            key={cat.key}
            disabled={!available}
            onPress={available && cat.href ? () => router.push(cat.href as Href) : undefined}
            style={{ opacity: available ? 1 : 0.55 }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: theme.spacing.md, flex: 1 }}>
                <Text style={{ fontSize: 24 }}>{cat.emoji}</Text>
                <View style={{ flex: 1 }}>
                  <Text variant="heading">{t(cat.key)}</Text>
                  {available ? (
                    <Text variant="caption" color="textMuted">
                      {cat.done}/{cat.total} {unitFor(cat.key)} {t('practice.done')}
                    </Text>
                  ) : null}
                </View>
              </View>
              {available ? (
                cat.done === cat.total ? (
                  <Badge label="✓" tone="success" />
                ) : (
                  <Badge label={String(cat.total)} tone="primary" />
                )
              ) : (
                <Badge label={t('practice.comingSoon')} tone="neutral" />
              )}
            </View>
          </Card>
        );
      })}
    </Screen>
  );
}
