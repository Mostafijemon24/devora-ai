import { PROJECTS } from '@devora/curriculum';
import { router } from 'expo-router';
import { View } from 'react-native';
import { ScreenHeader } from '@/components/screen-header';
import { Badge, Card, ProgressBar, Screen, Text } from '@/components/ui';
import { isProjectUnlocked, projectProgress } from '@/lib/progress';
import { useTranslation } from '@/i18n';
import { useProgressStore } from '@/stores/progress-store';
import { useTheme } from '@/theme';

export default function ProjectsScreen() {
  const theme = useTheme();
  const { t, loc } = useTranslation();
  const lessons = useProgressStore((s) => s.lessons);
  const projectRecords = useProgressStore((s) => s.projects);

  return (
    <Screen scroll>
      <ScreenHeader title={t('projects.title')} subtitle={t('projects.subtitle')} />
      {PROJECTS.map((project) => {
        const unlocked = isProjectUnlocked(project, lessons);
        const prog = projectProgress(project, projectRecords[project.id]);
        const started = prog.completed > 0;

        return (
          <Card
            key={project.id}
            disabled={!unlocked}
            onPress={
              unlocked
                ? () => router.push({ pathname: '/project/[slug]', params: { slug: project.slug } })
                : undefined
            }
            style={{ opacity: unlocked ? 1 : 0.55 }}
          >
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <Badge label={`${t('learn.level')} ${project.level}`} tone="primary" />
              {!unlocked ? (
                <Badge label={`🔒 ${t('projects.locked')}`} tone="neutral" />
              ) : prog.done ? (
                <Badge label={t('projects.completed')} tone="success" />
              ) : (
                <Badge label={project.difficulty} tone="neutral" />
              )}
            </View>

            <Text variant="heading">{loc(project.title)}</Text>
            <Text color="textSecondary">{loc(project.summary)}</Text>

            {unlocked ? (
              <View style={{ gap: theme.spacing.xs, marginTop: theme.spacing.xs }}>
                {started ? (
                  <ProgressBar value={prog.percent / 100} tone={prog.done ? 'success' : 'primary'} />
                ) : null}
                <Text variant="caption" color="textMuted">
                  {started
                    ? `${prog.completed}/${prog.total} ${t('projects.steps')} ${t('projects.done')}`
                    : `${project.steps.length} ${t('projects.steps')} · ${project.estimatedMinutes} ${t('learn.minutes')}`}
                </Text>
              </View>
            ) : (
              <Text variant="caption" color="textMuted">
                {t('projects.unlockHint')}
              </Text>
            )}
          </Card>
        );
      })}
    </Screen>
  );
}
