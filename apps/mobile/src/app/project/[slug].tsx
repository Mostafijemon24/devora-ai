import { getProjectBySlug } from '@devora/curriculum';
import { Stack, useLocalSearchParams } from 'expo-router';
import { Pressable, View } from 'react-native';
import { Badge, Card, CodeBlock, EmptyState, ProgressBar, Screen, Text } from '@/components/ui';
import { projectProgress } from '@/lib/progress';
import { useTranslation } from '@/i18n';
import { useAuthStore } from '@/stores/auth-store';
import { useProgressStore } from '@/stores/progress-store';
import { useTheme } from '@/theme';

export default function ProjectScreen() {
  const theme = useTheme();
  const { t, loc } = useTranslation();
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;

  const userId = useAuthStore((s) => s.session?.user.id);
  const record = useProgressStore((s) => (project ? s.projects[project.id] : undefined));
  const setProjectStep = useProgressStore((s) => s.setProjectStep);

  if (!project) {
    return (
      <>
        <Stack.Screen options={{ title: t('projects.title') }} />
        <Screen>
          <EmptyState message={t('projects.empty')} />
        </Screen>
      </>
    );
  }

  const prog = projectProgress(project, record);
  const total = project.steps.length;

  const toggleStep = (stepId: string, currentlyDone: boolean) => {
    if (!userId) return;
    setProjectStep(userId, project.id, stepId, !currentlyDone, total);
  };

  return (
    <>
      <Stack.Screen options={{ title: loc(project.title) }} />
      <Screen scroll>
        <View style={{ flexDirection: 'row', gap: theme.spacing.sm, flexWrap: 'wrap' }}>
          <Badge label={`${t('learn.level')} ${project.level}`} tone="primary" />
          <Badge label={project.difficulty} tone="neutral" />
          <Badge
            label={`${t('projects.estimated')}: ${project.estimatedMinutes} ${t('learn.minutes')}`}
            tone="neutral"
          />
        </View>

        <Text variant="title">{loc(project.title)}</Text>

        <View style={{ gap: theme.spacing.xs }}>
          <ProgressBar value={prog.percent / 100} tone={prog.done ? 'success' : 'primary'} />
          <Text variant="caption" color="textMuted">
            {prog.completed}/{prog.total} {t('projects.steps')} {t('projects.done')}
          </Text>
        </View>

        {prog.done ? (
          <Card elevated style={{ borderColor: theme.colors.success }}>
            <Text color="success" weight="semibold">
              {t('projects.celebrate')}
            </Text>
          </Card>
        ) : null}

        {/* Goal */}
        <Card>
          <Text variant="label" color="primary">
            🎯 {t('projects.goal')}
          </Text>
          <Text style={{ lineHeight: 22 }}>{loc(project.summary)}</Text>
        </Card>

        {/* Tech */}
        {project.techTags.length > 0 ? (
          <View style={{ flexDirection: 'row', gap: theme.spacing.xs, flexWrap: 'wrap' }}>
            {project.techTags.map((tag) => (
              <Badge key={tag} label={tag} tone="primary" />
            ))}
          </View>
        ) : null}

        {/* Requirements */}
        {project.requirements.length > 0 ? (
          <Card>
            <Text variant="label" color="textSecondary">
              ✅ {t('projects.requirements')}
            </Text>
            {project.requirements.map((req, i) => (
              <Text key={i} style={{ lineHeight: 22 }}>
                • {loc(req)}
              </Text>
            ))}
          </Card>
        ) : null}

        {/* Milestones */}
        <Text variant="heading" style={{ marginTop: theme.spacing.xs }}>
          {t('projects.milestones')}
        </Text>
        {project.steps.map((step, index) => {
          const done = Boolean(record?.steps[step.id]);
          return (
            <Card key={step.id} style={done ? { borderColor: theme.colors.success } : undefined}>
              <Pressable
                onPress={() => toggleStep(step.id, done)}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: done }}
                style={{ flexDirection: 'row', gap: theme.spacing.md, alignItems: 'center' }}
              >
                <View
                  style={{
                    width: 26,
                    height: 26,
                    borderRadius: theme.radius.full,
                    borderWidth: 2,
                    borderColor: done ? theme.colors.success : theme.colors.border,
                    backgroundColor: done ? theme.colors.success : 'transparent',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {done ? (
                    <Text color="primaryText" weight="bold">
                      ✓
                    </Text>
                  ) : null}
                </View>
                <Text variant="heading" style={{ flex: 1 }}>
                  {index + 1}. {loc(step.title)}
                </Text>
              </Pressable>

              <Text style={{ lineHeight: 22 }}>{loc(step.description)}</Text>

              {step.snippet ? <CodeBlock code={step.snippet} /> : null}

              {step.checklist.length > 0 ? (
                <View style={{ gap: 2 }}>
                  {step.checklist.map((item, i) => (
                    <Text key={i} variant="caption" color="textSecondary">
                      ☑ {loc(item)}
                    </Text>
                  ))}
                </View>
              ) : null}
            </Card>
          );
        })}

        {/* Mentor tips */}
        {project.tips.length > 0 ? (
          <Card>
            <Text variant="label" color="primary">
              💡 {t('projects.tips')}
            </Text>
            {project.tips.map((tip, i) => (
              <Text key={i} style={{ lineHeight: 22 }}>
                • {loc(tip)}
              </Text>
            ))}
          </Card>
        ) : null}
      </Screen>
    </>
  );
}
