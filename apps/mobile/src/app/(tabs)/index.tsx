import { SKILLS, getModuleBySlug } from '@devora/curriculum';
import { dailyLessonGoal, levelFromXp, masteryPercent } from '@devora/shared';
import { type Href, router } from 'expo-router';
import { Pressable, View } from 'react-native';
import { ScreenHeader } from '@/components/screen-header';
import { Badge, Button, Card, ProgressBar, Screen, Text } from '@/components/ui';
import { buildDailyPlan, type PlanTask } from '@/lib/daily-plan';
import { greetingKey } from '@/lib/greeting';
import {
  lessonsCompletedToday,
  nextIncompleteLesson,
  weakestSkill,
} from '@/lib/progress';
import { useTranslation, type StringKey } from '@/i18n';
import { useOnboardingStore } from '@/stores/onboarding-store';
import { useProgressStore } from '@/stores/progress-store';
import { useTheme } from '@/theme';

export default function HomeScreen() {
  const theme = useTheme();
  const { t, loc } = useTranslation();

  const lessons = useProgressStore((s) => s.lessons);
  const xp = useProgressStore((s) => s.xp);
  const streak = useProgressStore((s) => s.streak);
  const exercises = useProgressStore((s) => s.exercises);
  const reviews = useProgressStore((s) => s.reviews);
  const dailyMinutes = useOnboardingStore((s) => s.answers?.dailyMinutes ?? 60);

  const level = levelFromXp(xp);
  const goal = dailyLessonGoal(dailyMinutes);
  const doneToday = lessonsCompletedToday(lessons);
  const goalPercent = masteryPercent(Math.min(doneToday, goal), goal);

  const continueLesson = nextIncompleteLesson(lessons);
  const continueModule = continueLesson ? getModuleBySlug(continueLesson.moduleId) : undefined;

  const weak = weakestSkill(lessons);
  const weakSkill = weak ? SKILLS.find((s) => s.id === weak.skillId) : undefined;

  const plan = buildDailyPlan({ lessons, exercises, reviews, dailyMinutes });
  const planAllDone = plan.every((task) => task.done);

  const planLabel = (task: PlanTask): string => {
    const key: StringKey =
      task.kind === 'review'
        ? task.done
          ? 'home.plan.reviewDone'
          : 'home.plan.review'
        : task.kind === 'continue'
          ? task.done
            ? 'home.plan.continueDone'
            : 'home.plan.continue'
          : task.kind === 'goal'
            ? 'home.plan.goal'
            : task.done
              ? 'home.plan.practiceDone'
              : 'home.plan.practice';
    return t(key);
  };

  const planMeta = (task: PlanTask): string | undefined => {
    if (task.kind === 'review' && !task.done) return `${task.count} ${t('home.plan.reviewCount')}`;
    if (task.kind === 'goal') return `${task.count}/${task.total}`;
    return undefined;
  };

  const planHref = (task: PlanTask): Href | undefined => {
    if (task.done) return undefined;
    if (task.kind === 'review') return '/review';
    if (task.kind === 'continue' && task.lessonSlug)
      return { pathname: '/lesson/[slug]', params: { slug: task.lessonSlug } };
    if (task.kind === 'goal') return '/learn';
    if (task.kind === 'practice' && task.exerciseId)
      return { pathname: '/exercise/[id]', params: { id: task.exerciseId } };
    return undefined;
  };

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

      <Card>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Text variant="label" color="textSecondary">
            🗓️ {t('home.plan.title')}
          </Text>
          {planAllDone ? <Badge label="✓" tone="success" /> : null}
        </View>
        {planAllDone ? (
          <Text color="success" weight="semibold">
            {t('home.plan.allDone')}
          </Text>
        ) : (
          plan.map((task) => {
            const href = planHref(task);
            const meta = planMeta(task);
            return (
              <Pressable
                key={task.id}
                disabled={!href}
                onPress={href ? () => router.push(href) : undefined}
                style={{ flexDirection: 'row', alignItems: 'center', gap: theme.spacing.sm, paddingVertical: 4 }}
              >
                <Text color={task.done ? 'success' : 'textMuted'}>{task.done ? '✓' : '○'}</Text>
                <Text style={{ flex: 1 }} color={task.done ? 'textMuted' : 'text'}>
                  {planLabel(task)}
                </Text>
                {meta ? (
                  <Text variant="caption" color="textSecondary">
                    {meta}
                  </Text>
                ) : null}
              </Pressable>
            );
          })
        )}
      </Card>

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
