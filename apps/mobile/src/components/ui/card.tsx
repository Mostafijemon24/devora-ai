import type { ReactNode } from 'react';
import { Pressable, View, type ViewStyle } from 'react-native';
import { useTheme } from '@/theme';

export interface CardProps {
  children: ReactNode;
  onPress?: () => void;
  elevated?: boolean;
  style?: ViewStyle;
  disabled?: boolean;
}

export function Card({ children, onPress, elevated = false, style, disabled }: CardProps) {
  const theme = useTheme();

  const base: ViewStyle = {
    backgroundColor: elevated ? theme.colors.surfaceElevated : theme.colors.surface,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.lg,
    gap: theme.spacing.sm,
    // Subtle elevation only (Section 22 — avoid heavy shadows).
    ...(elevated
      ? {
          shadowColor: '#000',
          shadowOpacity: theme.scheme === 'dark' ? 0.4 : 0.06,
          shadowRadius: 10,
          shadowOffset: { width: 0, height: 4 },
          elevation: 2,
        }
      : {}),
  };

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        disabled={disabled}
        accessibilityRole="button"
        accessibilityState={{ disabled: !!disabled }}
        style={({ pressed }) => [base, { opacity: pressed || disabled ? 0.7 : 1 }, style]}
      >
        {children}
      </Pressable>
    );
  }

  return <View style={[base, style]}>{children}</View>;
}
