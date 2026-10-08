import {
  curriculumStats,
  validateCurriculum,
  type ContentIssue,
  type ContentStats,
} from '@devora/curriculum';
import { Stack } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import { View } from 'react-native';
import { Badge, Button, Card, EmptyState, Screen, Text } from '@/components/ui';
import { useTranslation } from '@/i18n';
import { useAuthStore } from '@/stores/auth-store';
import { useTheme } from '@/theme';

function StatTile({ label, value }: { label: string; value: number }) {
  const theme = useTheme();
  return (
    <View
      style={{
        flexGrow: 1,
        flexBasis: '30%',
        backgroundColor: theme.colors.surfaceElevated,
        borderRadius: theme.radius.md,
        paddingVertical: theme.spacing.md,
        paddingHorizontal: theme.spacing.md,
        gap: 2,
      }}
    >
      <Text variant="heading" weight="bold" style={{ color: theme.colors.primary }}>
        {value}
      </Text>
      <Text variant="caption" color="textMuted">
        {label}
      </Text>
    </View>
  );
}

function IssueRow({ issue }: { issue: ContentIssue }) {
  const theme = useTheme();
  const color = issue.severity === 'error' ? theme.colors.danger : theme.colors.warning;
  return (
    <View style={{ paddingVertical: theme.spacing.sm, gap: 2 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: theme.spacing.sm }}>
        <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: color }} />
        <Text weight="semibold" variant="caption" style={{ color }}>
          {issue.code}
        </Text>
      </View>
      <Text variant="caption">{issue.message}</Text>
      <Text variant="caption" color="textMuted">
        {issue.ref}
      </Text>
    </View>
  );
}

export default function AdminScreen() {
  const { t } = useTranslation();
  const theme = useTheme();
  const role = useAuthStore((s) => s.session?.user.role);

  const stats: ContentStats = useMemo(() => curriculumStats(), []);
  const [issues, setIssues] = useState<ContentIssue[]>(() => validateCurriculum());

  const revalidate = useCallback(() => setIssues(validateCurriculum()), []);

  if (role !== 'admin') {
    return (
      <>
        <Stack.Screen options={{ title: t('admin.title') }} />
        <EmptyState message={t('admin.notAuthorized')} />
      </>
    );
  }

  const errors = issues.filter((i) => i.severity === 'error');
  const warnings = issues.filter((i) => i.severity === 'warning');

  return (
    <>
      <Stack.Screen options={{ title: t('admin.title') }} />
      <Screen scroll>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: theme.spacing.sm }}>
          <Text variant="title" weight="bold">
            {t('admin.title')}
          </Text>
          <Badge label={t('admin.internal')} tone="warning" />
        </View>
        <Text color="textSecondary">{t('admin.subtitle')}</Text>

        <View style={{ gap: 8 }}>
          <Text variant="label" color="textSecondary">
            {t('admin.inventory')}
          </Text>
          <Card>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing.sm }}>
              <StatTile label={t('admin.stat.modules')} value={stats.modules} />
              <StatTile label={t('admin.stat.lessons')} value={stats.lessons} />
              <StatTile label={t('admin.stat.exercises')} value={stats.exercises} />
              <StatTile label={t('admin.stat.quizzes')} value={stats.quizzes} />
              <StatTile label={t('admin.stat.questions')} value={stats.questions} />
              <StatTile label={t('admin.stat.projects')} value={stats.projects} />
            </View>
          </Card>
        </View>

        <View style={{ gap: 8 }}>
          <Text variant="label" color="textSecondary">
            {t('admin.byLevel')}
          </Text>
          <Card>
            {stats.byLevel
              .filter((row) => row.lessons > 0)
              .map((row) => (
                <View
                  key={row.slug}
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    paddingVertical: theme.spacing.sm,
                  }}
                >
                  <Text weight="semibold">
                    {t('admin.level')} {row.level} · {row.slug}
                  </Text>
                  <Text variant="caption" color="textMuted">
                    {row.lessons} {t('admin.stat.lessons')} · {row.exercises}{' '}
                    {t('admin.stat.exercises')} · {row.quizzes} {t('admin.stat.quizzes')}
                  </Text>
                </View>
              ))}
          </Card>
        </View>

        <View style={{ gap: 8 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: theme.spacing.sm }}>
            <Text variant="label" color="textSecondary">
              {t('admin.validation')}
            </Text>
            <Badge
              label={`${errors.length} ${t('admin.errors')}`}
              tone={errors.length > 0 ? 'danger' : 'success'}
            />
            <Badge
              label={`${warnings.length} ${t('admin.warnings')}`}
              tone={warnings.length > 0 ? 'warning' : 'neutral'}
            />
          </View>
          <Card>
            {issues.length === 0 ? (
              <Text color="success" weight="semibold">
                {t('admin.healthy')}
              </Text>
            ) : (
              issues.map((issue, index) => <IssueRow key={`${issue.ref}-${index}`} issue={issue} />)
            )}
            <View style={{ marginTop: theme.spacing.md }}>
              <Button label={t('admin.revalidate')} variant="secondary" onPress={revalidate} />
            </View>
          </Card>
        </View>
      </Screen>
    </>
  );
}
