import { View } from 'react-native';
import { useTheme } from '@/theme';

export interface ProgressBarProps {
  /** 0..1 */
  value: number;
  tone?: 'primary' | 'success';
  height?: number;
}

export function ProgressBar({ value, tone = 'primary', height = 8 }: ProgressBarProps) {
  const theme = useTheme();
  const clamped = Math.max(0, Math.min(1, value));
  const color = tone === 'success' ? theme.colors.success : theme.colors.primary;

  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: Math.round(clamped * 100) }}
      style={{
        height,
        borderRadius: theme.radius.full,
        backgroundColor: theme.colors.border,
        overflow: 'hidden',
      }}
    >
      <View
        style={{
          width: `${clamped * 100}%`,
          height: '100%',
          borderRadius: theme.radius.full,
          backgroundColor: color,
        }}
      />
    </View>
  );
}
