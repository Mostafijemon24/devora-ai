import { Text as RNText, type TextProps as RNTextProps } from 'react-native';
import { useTheme } from '@/theme';
import type { FontSizeToken } from '@/theme';

type Variant = 'display' | 'title' | 'heading' | 'body' | 'label' | 'caption' | 'code';
type ColorToken =
  | 'text'
  | 'textSecondary'
  | 'textMuted'
  | 'primary'
  | 'primaryText'
  | 'success'
  | 'danger';

export interface TextProps extends RNTextProps {
  variant?: Variant;
  color?: ColorToken;
  weight?: 'regular' | 'medium' | 'semibold' | 'bold';
  center?: boolean;
}

const VARIANT_SIZE: Record<Variant, FontSizeToken> = {
  display: '3xl',
  title: '2xl',
  heading: 'xl',
  body: 'base',
  label: 'sm',
  caption: 'xs',
  code: 'sm',
};

const VARIANT_WEIGHT: Record<Variant, 'regular' | 'medium' | 'semibold' | 'bold'> = {
  display: 'bold',
  title: 'bold',
  heading: 'semibold',
  body: 'regular',
  label: 'medium',
  caption: 'regular',
  code: 'regular',
};

export function Text({
  variant = 'body',
  color = 'text',
  weight,
  center,
  style,
  ...rest
}: TextProps) {
  const theme = useTheme();
  const resolvedWeight = weight ?? VARIANT_WEIGHT[variant];

  return (
    <RNText
      style={[
        {
          color: theme.colors[color],
          fontSize: theme.fontSize[VARIANT_SIZE[variant]],
          fontWeight: theme.fontWeight[resolvedWeight],
          fontFamily: variant === 'code' ? theme.fonts.mono : theme.fonts.sans,
          textAlign: center ? 'center' : undefined,
        },
        style,
      ]}
      {...rest}
    />
  );
}
