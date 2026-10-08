import { Tabs } from 'expo-router';
import { Text, type ColorValue } from 'react-native';
import { useTranslation } from '@/i18n';
import { useTheme } from '@/theme';

function TabIcon({ emoji, color }: { emoji: string; color: ColorValue }) {
  return <Text style={{ fontSize: 20, color }}>{emoji}</Text>;
}

export default function TabsLayout() {
  const theme = useTheme();
  const { t } = useTranslation();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textMuted,
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopColor: theme.colors.border,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '500' },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: t('tab.home'),
          tabBarIcon: ({ color }) => <TabIcon emoji="🏠" color={color} />,
        }}
      />
      <Tabs.Screen
        name="learn"
        options={{
          title: t('tab.learn'),
          tabBarIcon: ({ color }) => <TabIcon emoji="📚" color={color} />,
        }}
      />
      <Tabs.Screen
        name="practice"
        options={{
          title: t('tab.practice'),
          tabBarIcon: ({ color }) => <TabIcon emoji="🧩" color={color} />,
        }}
      />
      <Tabs.Screen
        name="projects"
        options={{
          title: t('tab.projects'),
          tabBarIcon: ({ color }) => <TabIcon emoji="🚀" color={color} />,
        }}
      />
      <Tabs.Screen
        name="mentor"
        options={{
          title: t('tab.mentor'),
          tabBarIcon: ({ color }) => <TabIcon emoji="🤖" color={color} />,
        }}
      />
    </Tabs>
  );
}
