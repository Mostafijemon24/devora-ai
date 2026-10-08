import { SKILLS, getModuleBySlug } from '@devora/curriculum';
import { dailyLessonGoal, levelFromXp, masteryPercent } from '@devora/shared';
import { router } from 'expo-router';
import { View } from 'react-native';
import { ScreenHeader } from '@/components/screen-header';
import { Badge, Button, Card, ProgressBar, Screen, Text } from '@/components/ui';
import { greetingKey } from '@/lib/greeting';
import {
  lessonsCompletedToday,
  nextIncompleteLesson,
  weakestSkill,
} from '@/lib/progress';
import { useTranslation } from '@/i18n';
import { useOnboardingStore } from '@/stores/onboarding-store';
import { useProgressStore } from '@/stores/progress-store';
import { useTheme } from '@/theme';

export default function HomeScreen() {
  const theme = useTheme();
  const { t, loc } = useTranslation();

  const lessons = useProgressStore((s) => s.lessons);
  const xp = useProgressStore((s) => s.xp);
  const streak = useProgressStore((s) => s.streak);
  const dailyMinutes = useOnboardingStore((s) => s.answers?.dailyMinutes ?? 60);

  const level = levelFromXp(xp);
  const goal = dailyLessonGoal(dailyMinutes);
  const doneToday = lessonsCompletedToday(lessons);
  const goalPercent = masteryPercent(Math.min(doneToday, goal), goal);

  const continueLesson = nextIncompleteLesson(lessons);
  const continueModule = continueLesson ? getModuleBySlug(continueLesson.moduleId) : undefined;

  const weak = weakestSkill(lessons);
  const weakSkill = weak ? SKILLS.find((s) => s.id === weak.skillId) : undefined;

  return (
    <Screen scroll>
      <ScreenHeader title={t(greetingKey())} subtitle={t('app.tagline')} />

      {continueLesson && continueModule ? (
        <Card
          elevated
          onPress={() =>
            router.push({ pathname: '/lesson/[slug]', params: { slug: continueLesson.slug } })
          }
        >
          <Text variant="label" color="primary">
            {t('home.continueLearning')}
          </Text>
          <Text variant="heading">{loc(continueLesson.title)}</Text>
          <Text color="textSecondary">
            {t('learn.level')} {continueModule.level} · {loc(continueModule.title)}
          </Text>
          <View style={{ marginTop: theme.spacing.sm }}>
            <Button
              label={t('learn.start')}
              onPress={() =>
                router.push({ pathname: '/lesson/[slug]', params: { slug: continueLesson.slug } })
              }
            />
          </View>
        </Card>
      ) : (
        <Card elevated>
          <Text variant="heading">🎉</Text>
          <Text>{t('learn.completed')}</Text>
        </Card>
      )}

      <View style={{ flexDirection: 'row', gap: theme.spacing.md }}>
        <Card style={{ flex: 1 }} onPress={() => router.push('/progress')}>
          <Text variant="label" color="textSecondary">
            {t('home.todaysGoal')}
          </Text>
          <Text variant="title">
            {doneToday}/{goal}
          </Text>
          <ProgressBar value={goalPercent / 100} tone={goalPercent >= 100 ? 'success' : 'primary'} />
        </Card>
        <Card style={{ flex: 1 }} onPress={() => router.push('/progress')}>
          <Text variant="label" color="textSecondary">
            {t('home.streak')}
          </Text>
          <Text variant="title">🔥 {streak.current}</Text>
          <Text variant="caption" color="textMuted">
            {t('home.days')} · Lv {level}
          </Text>
        </Card>
      </View>

      {weak && weakSkill ? (
        <Card onPress={() => router.push('/progress')}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <Text variant="label" color="textSecondary">
              {t('home.weakArea')}
            </Text>
            <Badge label={`${weak.percent}%`} tone="warning" />
          </View>
          <Text variant="heading">{loc(weakSkill.name)}</Text>
          <ProgressBar value={weak.percent / 100} />
        </Card>
      ) : null}

      <Card onPress={() => router.push('/learn')}>
        <Text variant="label" color="textSecondary">
          {t('home.recommended')}
        </Text>
        <Text variant="heading">{t('learn.roadmap')}</Text>
        <Text color="textSecondary">{t('app.tagline')}</Text>
      </Card>
    </Screen>
  );
}
