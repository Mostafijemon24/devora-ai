import { ActivityIndicator, Pressable, View, type ViewStyle } from 'react-native';
import { useTheme } from '@/theme';
import { Text } from './text';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';
type Size = 'sm' | 'md' | 'lg';

export interface ButtonProps {
  label: string;
  onPress?: () => void;
  variant?: Variant;
  size?: Size;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  style?: ViewStyle;
}

export function Button({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled,
  loading,
  fullWidth,
  style,
}: ButtonProps) {
  const theme = useTheme();

  const paddingVertical = size === 'sm' ? theme.spacing.sm : size === 'lg' ? theme.spacing.lg : theme.spacing.md;
  const paddingHorizontal = size === 'sm' ? theme.spacing.md : theme.spacing.xl;

  const bg: Record<Variant, string> = {
    primary: theme.colors.primary,
    secondary: theme.colors.surfaceElevated,
    ghost: 'transparent',
    danger: theme.colors.danger,
  };
  const fg: Record<Variant, 'primaryText' | 'text' | 'primary'> = {
    primary: 'primaryText',
    secondary: 'text',
    ghost: 'primary',
    danger: 'primaryText',
  };

  const base: ViewStyle = {
    backgroundColor: bg[variant],
    paddingVertical,
    paddingHorizontal,
    borderRadius: theme.radius.md,
    borderWidth: variant === 'secondary' ? 1 : 0,
    borderColor: theme.colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: theme.spacing.sm,
    alignSelf: fullWidth ? 'stretch' : 'flex-start',
    opacity: disabled ? 0.5 : 1,
  };

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: !!(disabled || loading), busy: !!loading }}
      style={({ pressed }) => [base, { opacity: pressed && !disabled ? 0.85 : base.opacity }, style]}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'secondary' || variant === 'ghost' ? theme.colors.primary : theme.colors.primaryText} />
      ) : (
        <View>
          <Text weight="semibold" color={fg[variant]}>
            {label}
          </Text>
        </View>
      )}
    </Pressable>
  );
}
