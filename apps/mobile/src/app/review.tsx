import type { ReviewGrade } from '@devora/shared';
import { Stack, router } from 'expo-router';
import { View } from 'react-native';
import { Badge, Button, Card, Screen, Text } from '@/components/ui';
import { dueReviews } from '@/lib/review';
import { useTranslation } from '@/i18n';
import { useAuthStore } from '@/stores/auth-store';
import { useProgressStore } from '@/stores/progress-store';
import { useTheme } from '@/theme';

const GRADES: { grade: ReviewGrade; labelKey: 'review.again' | 'review.hard' | 'review.good' | 'review.easy'; tone: 'danger' | 'warning' | 'primary' | 'success' }[] = [
  { grade: 'again', labelKey: 'review.again', tone: 'danger' },
  { grade: 'hard', labelKey: 'review.hard', tone: 'warning' },
  { grade: 'good', labelKey: 'review.good', tone: 'primary' },
  { grade: 'easy', labelKey: 'review.easy', tone: 'success' },
];

export default function ReviewScreen() {
  const theme = useTheme();
  const { t, loc } = useTranslation();
  const userId = useAuthStore((s) => s.session?.user.id);
  const reviews = useProgressStore((s) => s.reviews);
  const lessons = useProgressStore((s) => s.lessons);
  const reviewConcept = useProgressStore((s) => s.reviewConcept);

  const due = dueReviews(reviews, lessons);

  const grade = (conceptId: string, g: ReviewGrade) => {
    if (userId) reviewConcept(userId, conceptId, g);
  };

  return (
    <>
      <Stack.Screen options={{ title: t('review.title') }} />
      <Screen scroll>
        <Text color="textSecondary">{t('review.subtitle')}</Text>

        {due.length === 0 ? (
          <Card elevated style={{ borderColor: theme.colors.success }}>
            <Text color="success" weight="semibold">
              {t('review.allDone')}
            </Text>
          </Card>
        ) : (
          due.map(({ lesson, state }) => (
            <Card key={lesson.id}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Badge label={`×${state.reps}`} tone="neutral" />
                <Badge label={lesson.difficulty} tone="primary" />
              </View>
              <Text variant="heading">{loc(lesson.title)}</Text>

              <Button
                label={t('review.open')}
                variant="secondary"
                fullWidth
                onPress={() => router.push({ pathname: '/lesson/[slug]', params: { slug: lesson.slug } })}
              />

              <Text variant="label" color="textSecondary">
                {t('review.howWell')}
              </Text>
              <View style={{ flexDirection: 'row', gap: theme.spacing.xs }}>
                {GRADES.map(({ grade: g, labelKey, tone }) => (
                  <View key={g} style={{ flex: 1 }}>
                    <Button
                      label={t(labelKey)}
                      size="sm"
                      variant={tone === 'primary' ? 'primary' : 'secondary'}
                      fullWidth
                      onPress={() => grade(lesson.id, g)}
                    />
                  </View>
                ))}
              </View>
            </Card>
          ))
        )}
      </Screen>
    </>
  );
}
