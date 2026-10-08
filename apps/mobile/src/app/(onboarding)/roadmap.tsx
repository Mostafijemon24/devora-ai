import { getModuleBySlug } from '@devora/curriculum';
import { Redirect, router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';
import { Badge, Button, Card, Screen, Text } from '@/components/ui';
import { useTranslation } from '@/i18n';
import { useAuthStore } from '@/stores/auth-store';
import { useOnboardingStore } from '@/stores/onboarding-store';
import { useSettingsStore } from '@/stores/settings-store';
import { useTheme } from '@/theme';

export default function RoadmapPreviewScreen() {
  const theme = useTheme();
  const { t, loc } = useTranslation();
  const roadmap = useOnboardingStore((s) => s.roadmap);
  const answers = useOnboardingStore((s) => s.answers);
  const complete = useOnboardingStore((s) => s.complete);
  const session = useAuthStore((s) => s.session);
  const setLanguage = useSettingsStore((s) => s.setLanguage);
  const [saving, setSaving] = useState(false);

  // Guard: if the user lands here without a generated plan, send them back.
  if (!roadmap || !answers) {
    return <Redirect href="/(onboarding)/assessment" />;
  }

  const recommended = getModuleBySlug(roadmap.recommendedModuleSlug);
  const upcoming = roadmap.moduleSlugs
    .map((slug) => getModuleBySlug(slug))
    .filter((m): m is NonNullable<typeof m> => Boolean(m));
  const review = roadmap.reviewSlugs
    .map((slug) => getModuleBySlug(slug))
    .filter((m): m is NonNullable<typeof m> => Boolean(m));

  const onStart = async () => {
    if (!session) return;
    setSaving(true);
    setLanguage(answers.language); // honor the language chosen during onboarding
    await complete(session.user.id);
    router.replace('/');
  };

  return (
    <Screen scroll>
      <View style={{ gap: theme.spacing.xs }}>
        <Text variant="display">{t('onboarding.planTitle')}</Text>
        <Text color="textSecondary">{t('onboarding.planSubtitle')}</Text>
      </View>

      {recommended ? (
        <Card elevated>
          <Badge label={t('onboarding.startHere')} tone="success" />
          <Text variant="title" style={{ marginTop: theme.spacing.xs }}>
            {t('learn.level')} {recommended.level} · {loc(recommended.title)}
          </Text>
          <Text color="textSecondary">{loc(recommended.summary)}</Text>
        </Card>
      ) : null}

      <View style={{ gap: theme.spacing.sm }}>
        <Text variant="label" color="textSecondary">
          {t('onboarding.levelsToLearn')} ({upcoming.length})
        </Text>
        {upcoming.slice(0, 8).map((m) => (
          <Card key={m.id}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: theme.spacing.md }}>
              <Badge label={`${t('learn.level')} ${m.level}`} tone="primary" />
              <Text style={{ flex: 1 }}>{loc(m.title)}</Text>
            </View>
          </Card>
        ))}
        {upcoming.length > 8 ? (
          <Text variant="caption" color="textMuted">
            + {upcoming.length - 8} {t('onboarding.levelsToLearn').toLowerCase()}
          </Text>
        ) : null}
      </View>

      {review.length > 0 ? (
        <View style={{ gap: theme.spacing.sm }}>
          <Text variant="label" color="textSecondary">
            {t('onboarding.review')}
          </Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing.sm }}>
            {review.map((m) => (
              <Badge key={m.id} label={loc(m.title)} tone="neutral" />
            ))}
          </View>
        </View>
      ) : null}

      <Button label={t('onboarding.startLearning')} fullWidth loading={saving} onPress={onStart} />
    </Screen>
  );
}
