import type { MentorResponse } from '@devora/shared';
import { View } from 'react-native';
import { Badge, Card, CodeBlock, ProgressBar, Text } from '@/components/ui';
import { useTranslation } from '@/i18n';
import { useTheme } from '@/theme';

/** Renders a structured mentor response according to its contract type. */
export function MentorMessage({ response }: { response: MentorResponse }) {
  const theme = useTheme();
  const { t } = useTranslation();

  switch (response.type) {
    case 'lesson_explanation':
      return (
        <Card>
          <Text variant="heading">{response.title}</Text>
          <Text style={{ lineHeight: 22 }}>{response.explanation}</Text>
          {response.example ? (
            <View style={{ gap: theme.spacing.xs }}>
              <Text variant="label" color="primary">
                ✨ {t('mentor.resp.example')}
              </Text>
              <CodeBlock code={response.example} />
            </View>
          ) : null}
          {response.hint ? (
            <Text variant="caption" color="textSecondary">
              💡 {t('mentor.resp.hint')}: {response.hint}
            </Text>
          ) : null}
          {response.nextStep ? (
            <Text variant="caption" color="primary">
              → {t('mentor.resp.nextStep')}: {response.nextStep}
            </Text>
          ) : null}
        </Card>
      );

    case 'code_review':
      return (
        <Card>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: theme.spacing.sm }}>
            <Text variant="label" color="textSecondary">
              {t('mentor.resp.score')}
            </Text>
            <Text variant="heading">{response.score}/100</Text>
          </View>
          <ProgressBar
            value={response.score / 100}
            tone={response.score >= 70 ? 'success' : 'primary'}
          />
          {response.strengths.length > 0 ? (
            <>
              <Text variant="label" color="success">
                ✅ {t('mentor.resp.strengths')}
              </Text>
              {response.strengths.map((s, i) => (
                <Text key={i} style={{ lineHeight: 22 }}>
                  • {s}
                </Text>
              ))}
            </>
          ) : null}
          {response.problems.length > 0 ? (
            <>
              <Text variant="label" color="danger">
                ⚠️ {t('mentor.resp.problems')}
              </Text>
              {response.problems.map((p, i) => (
                <View key={i} style={{ gap: 2 }}>
                  <Text weight="semibold">• {p.issue}</Text>
                  <Text variant="caption" color="textSecondary">
                    {t('mentor.resp.why')}: {p.why}
                  </Text>
                  <Text variant="caption" color="primary">
                    {t('mentor.resp.suggestion')}: {p.suggestion}
                  </Text>
                </View>
              ))}
            </>
          ) : null}
          {response.improvedVersion ? (
            <View style={{ gap: theme.spacing.xs }}>
              <Text variant="label" color="primary">
                {t('mentor.resp.improved')}
              </Text>
              <CodeBlock code={response.improvedVersion} />
            </View>
          ) : null}
        </Card>
      );

    case 'hint':
      return (
        <Card>
          <Badge label={response.level.replace(/_/g, ' ')} tone="primary" />
          <Text style={{ lineHeight: 22 }}>{response.content}</Text>
        </Card>
      );

    case 'debug':
      return (
        <Card>
          <Text weight="semibold">{response.likelyRootCause}</Text>
          <Text style={{ lineHeight: 22 }}>{response.explanation}</Text>
          <Text variant="caption" color="primary">
            💡 {response.hint}
          </Text>
          {response.solution ? <CodeBlock code={response.solution} /> : null}
        </Card>
      );

    case 'socratic':
      return (
        <Card>
          <Text variant="heading">❓ {response.guidingQuestion}</Text>
          {response.encouragement ? (
            <Text variant="caption" color="success">
              {response.encouragement}
            </Text>
          ) : null}
        </Card>
      );

    case 'interview':
      return (
        <Card>
          <View style={{ flexDirection: 'row', gap: theme.spacing.xs }}>
            <Badge label={response.level} tone="primary" />
            <Badge label={response.category} tone="neutral" />
          </View>
          <Text variant="heading">{response.question}</Text>
          {response.followUps.length > 0 ? (
            <>
              <Text variant="label" color="textSecondary">
                {t('mentor.resp.followUps')}
              </Text>
              {response.followUps.map((f, i) => (
                <Text key={i} variant="caption" color="textSecondary">
                  • {f}
                </Text>
              ))}
            </>
          ) : null}
        </Card>
      );

    case 'plain':
    default:
      return (
        <Card>
          <Text style={{ lineHeight: 22 }}>{'content' in response ? response.content : ''}</Text>
        </Card>
      );
  }
}
