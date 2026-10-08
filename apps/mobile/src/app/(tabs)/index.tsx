import { LESSONS, MODULES } from '@devora/curriculum';
import { router } from 'expo-router';
import { View } from 'react-native';
import { ScreenHeader } from '@/components/screen-header';
import { Badge, Button, Card, ProgressBar, Screen, Text } from '@/components/ui';
import { greetingKey } from '@/lib/greeting';
import { useTranslation } from '@/i18n';
import { useTheme } from '@/theme';

export default function HomeScreen() {
  const theme = useTheme();
  const { t, loc } = useTranslation();

  // First lesson of the roadmap — the honest "continue" target for a new learner.
  const firstLesson = LESSONS[0];
  const jsModule = MODULES.find((m) => m.slug === 'javascript');

  return (
    <Screen scroll>
      <ScreenHeader title={t(greetingKey())} subtitle={t('app.tagline')} />

      {firstLesson ? (
        <Card elevated onPress={() => router.push({ pathname: '/lesson/[slug]', params: { slug: firstLesson.slug } })}>
          <Text variant="label" color="primary">
            {t('home.continueLearning')}
          </Text>
          <Text variant="heading">{loc(firstLesson.title)}</Text>
          <Text color="textSecondary">{loc(firstLesson.content.motivation)}</Text>
          <View style={{ marginTop: theme.spacing.sm }}>
            <Button
              label={t('learn.start')}
              onPress={() =>
                router.push({ pathname: '/lesson/[slug]', params: { slug: firstLesson.slug } })
              }
            />
          </View>
        </Card>
      ) : null}

      <View style={{ flexDirection: 'row', gap: theme.spacing.md }}>
        <Card style={{ flex: 1 }}>
          <Text variant="label" color="textSecondary">
            {t('home.todaysGoal')}
          </Text>
          <Text variant="title">0%</Text>
          <ProgressBar value={0} />
        </Card>
        <Card style={{ flex: 1 }}>
          <Text variant="label" color="textSecondary">
            {t('home.streak')}
          </Text>
          <Text variant="title">🔥 0</Text>
          <Text variant="caption" color="textMuted">
            {t('home.days')}
          </Text>
        </Card>
      </View>

      <Card>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Text variant="label" color="textSecondary">
            {t('home.recommended')}
          </Text>
          <Badge label={`${t('learn.level')} ${jsModule?.level ?? 5}`} tone="primary" />
        </View>
        <Text variant="heading">{jsModule ? loc(jsModule.title) : 'JavaScript'}</Text>
        <Text color="textSecondary">{jsModule ? loc(jsModule.summary) : ''}</Text>
        <View style={{ marginTop: theme.spacing.sm }}>
          <Button
            label={t('learn.roadmap')}
            variant="secondary"
            onPress={() => router.push('/learn')}
          />
        </View>
      </Card>
    </Screen>
  );
}
