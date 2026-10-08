import { Platform } from 'react-native';

/**
 * Design tokens for Devora AI.
 * Professional, minimal, premium — no gradient overload, subtle elevation (Section 22).
 * All colors are referenced through the theme, never hardcoded in components.
 */

export const palette = {
  // Brand
  indigo50: '#EEF2FF',
  indigo100: '#E0E7FF',
  indigo500: '#6366F1',
  indigo600: '#4F46E5',
  indigo700: '#4338CA',

  // Accent (success / mastery)
  emerald500: '#10B981',
  emerald600: '#059669',

  amber500: '#F59E0B',
  rose500: '#F43F5E',
  rose600: '#E11D48',

  // Neutrals
  white: '#FFFFFF',
  black: '#000000',
  slate50: '#F8FAFC',
  slate100: '#F1F5F9',
  slate200: '#E2E8F0',
  slate300: '#CBD5E1',
  slate400: '#94A3B8',
  slate500: '#64748B',
  slate600: '#475569',
  slate700: '#334155',
  slate800: '#1E293B',
  slate900: '#0F172A',
  slate950: '#020617',
} as const;

export interface ThemeColors {
  background: string;
  surface: string;
  surfaceElevated: string;
  border: string;
  text: string;
  textSecondary: string;
  textMuted: string;
  primary: string;
  primaryText: string;
  primarySoft: string;
  success: string;
  warning: string;
  danger: string;
  overlay: string;
}

export const lightColors: ThemeColors = {
  background: palette.slate50,
  surface: palette.white,
  surfaceElevated: palette.white,
  border: palette.slate200,
  text: palette.slate900,
  textSecondary: palette.slate600,
  textMuted: palette.slate400,
  primary: palette.indigo600,
  primaryText: palette.white,
  primarySoft: palette.indigo50,
  success: palette.emerald600,
  warning: palette.amber500,
  danger: palette.rose600,
  overlay: 'rgba(15, 23, 42, 0.45)',
};

export const darkColors: ThemeColors = {
  background: palette.slate950,
  surface: palette.slate900,
  surfaceElevated: palette.slate800,
  border: palette.slate800,
  text: palette.slate50,
  textSecondary: palette.slate300,
  textMuted: palette.slate500,
  primary: palette.indigo500,
  primaryText: palette.white,
  primarySoft: palette.slate800,
  success: palette.emerald500,
  warning: palette.amber500,
  danger: palette.rose500,
  overlay: 'rgba(0, 0, 0, 0.6)',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  '2xl': 32,
  '3xl': 48,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 999,
} as const;

export const fontSize = {
  xs: 12,
  sm: 14,
  base: 16,
  lg: 18,
  xl: 20,
  '2xl': 24,
  '3xl': 30,
} as const;

export const fontWeight = {
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
} as const;

export const fonts = Platform.select({
  ios: { sans: 'system-ui', mono: 'ui-monospace' },
  android: { sans: 'sans-serif', mono: 'monospace' },
  default: { sans: 'System', mono: 'monospace' },
}) as { sans: string; mono: string };

export type SpacingToken = keyof typeof spacing;
export type RadiusToken = keyof typeof radius;
export type FontSizeToken = keyof typeof fontSize;
