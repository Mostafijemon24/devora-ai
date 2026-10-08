import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { Button, Card, ProgressBar, Screen, Text } from '@/components/ui';
import { STEPS, TOTAL_STEPS, buildAnswers } from '@/features/onboarding/questions';
import { useTranslation } from '@/i18n';
import { useOnboardingStore } from '@/stores/onboarding-store';
import { useTheme } from '@/theme';

export default function AssessmentScreen() {
  const theme = useTheme();
  const { t, loc } = useTranslation();
  const setPlan = useOnboardingStore((s) => s.setPlan);

  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const step = STEPS[stepIndex]!;
  const selected = answers[step.id];
  const isLast = stepIndex === TOTAL_STEPS - 1;

  const select = (value: string) => setAnswers((prev) => ({ ...prev, [step.id]: value }));

  const goNext = () => {
    if (!selected) return;
    if (isLast) {
      setPlan(buildAnswers(answers));
      router.replace('/(onboarding)/roadmap');
      return;
    }
    setStepIndex((i) => i + 1);
  };

  const goBack = () => {
    if (stepIndex === 0) return;
    setStepIndex((i) => i - 1);
  };

  return (
    <Screen scroll>
      <View style={{ gap: theme.spacing.sm }}>
        <Text variant="caption" color="textSecondary">
          {t('onboarding.step')} {stepIndex + 1} {t('onboarding.of')} {TOTAL_STEPS}
        </Text>
        <ProgressBar value={(stepIndex + 1) / TOTAL_STEPS} />
      </View>

      <Text variant="title">{loc(step.title)}</Text>

      <View style={{ gap: theme.spacing.md }}>
        {step.options.map((opt) => {
          const active = selected === opt.value;
          return (
            <Pressable key={opt.value} onPress={() => select(opt.value)} accessibilityRole="radio" accessibilityState={{ selected: active }}>
              <Card
                style={{
                  borderColor: active ? theme.colors.primary : theme.colors.border,
                  borderWidth: active ? 2 : 1,
                  backgroundColor: active ? theme.colors.primarySoft : theme.colors.surface,
                }}
              >
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Text weight={active ? 'semibold' : 'regular'}>{loc(opt.label)}</Text>
                  <Text style={{ color: active ? theme.colors.primary : theme.colors.textMuted }}>
                    {active ? '●' : '○'}
                  </Text>
                </View>
              </Card>
            </Pressable>
          );
        })}
      </View>

      <View style={{ flexDirection: 'row', gap: theme.spacing.md, marginTop: theme.spacing.md }}>
        {stepIndex > 0 ? (
          <Button label={t('onboarding.back')} variant="secondary" onPress={goBack} />
        ) : null}
        <View style={{ flex: 1 }}>
          <Button
            label={isLast ? t('onboarding.finish') : t('onboarding.next')}
            fullWidth
            disabled={!selected}
            onPress={goNext}
          />
        </View>
      </View>
    </Screen>
  );
}
