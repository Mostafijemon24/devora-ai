import { View } from 'react-native';
import { useTheme } from '@/theme';
import { Text } from './text';

type Tone = 'neutral' | 'primary' | 'success' | 'warning' | 'danger';

export interface BadgeProps {
  label: string;
  tone?: Tone;
}

export function Badge({ label, tone = 'neutral' }: BadgeProps) {
  const theme = useTheme();

  const toneColor: Record<Tone, string> = {
    neutral: theme.colors.textSecondary,
    primary: theme.colors.primary,
    success: theme.colors.success,
    warning: theme.colors.warning,
    danger: theme.colors.danger,
  };

  const color = toneColor[tone];

  return (
    <View
      style={{
        alignSelf: 'flex-start',
        paddingVertical: theme.spacing.xs / 2,
        paddingHorizontal: theme.spacing.sm,
        borderRadius: theme.radius.full,
        backgroundColor: tone === 'neutral' ? theme.colors.primarySoft : `${color}22`,
      }}
    >
      <Text variant="caption" weight="medium" style={{ color }}>
        {label}
      </Text>
    </View>
  );
}
