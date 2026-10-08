import { router } from 'expo-router';
import { Pressable, View } from 'react-native';
import { LanguageToggle, Text } from '@/components/ui';
import { useTheme } from '@/theme';

export interface ScreenHeaderProps {
  title: string;
  subtitle?: string;
  showSettings?: boolean;
}

export function ScreenHeader({ title, subtitle, showSettings = true }: ScreenHeaderProps) {
  const theme = useTheme();

  return (
    <View style={{ gap: theme.spacing.md }}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: theme.spacing.md,
        }}
      >
        <LanguageToggle />
        {showSettings ? (
          <Pressable
            onPress={() => router.push('/settings')}
            accessibilityRole="button"
            hitSlop={8}
            style={{
              width: 40,
              height: 40,
              borderRadius: theme.radius.full,
              backgroundColor: theme.colors.surface,
              borderWidth: 1,
              borderColor: theme.colors.border,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={{ fontSize: 18 }}>⚙️</Text>
          </Pressable>
        ) : null}
      </View>
      <View style={{ gap: 2 }}>
        <Text variant="title">{title}</Text>
        {subtitle ? <Text color="textSecondary">{subtitle}</Text> : null}
      </View>
    </View>
  );
}
