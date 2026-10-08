import type { LocalizedText } from '@devora/shared';
import { View } from 'react-native';
import { ScreenHeader } from '@/components/screen-header';
import { Badge, Card, Screen, Text } from '@/components/ui';
import { useTranslation } from '@/i18n';
import { useTheme } from '@/theme';

interface ProjectPreview {
  id: string;
  title: LocalizedText;
  level: number;
}

// Project catalog preview (full project engine lands in Phase 8).
const PROJECTS: ProjectPreview[] = [
  { id: 'saas-landing', title: { bn: 'SaaS ল্যান্ডিং পেজ', en: 'SaaS Landing Page' }, level: 1 },
  { id: 'dashboard-ui', title: { bn: 'রেসপনসিভ ড্যাশবোর্ড UI', en: 'Responsive Dashboard UI' }, level: 2 },
  { id: 'todo-app', title: { bn: 'অ্যাডভান্সড Todo অ্যাপ', en: 'Advanced Todo App' }, level: 6 },
  { id: 'weather-app', title: { bn: 'Weather / Movie API অ্যাপ', en: 'Weather / Movie API App' }, level: 7 },
  { id: 'crud-dashboard', title: { bn: 'CRUD অ্যাডমিন ড্যাশবোর্ড', en: 'CRUD Admin Dashboard' }, level: 8 },
  { id: 'fullstack-capstone', title: { bn: 'ফুল-স্ট্যাক ক্যাপস্টোন', en: 'Full-Stack Capstone' }, level: 22 },
];

export default function ProjectsScreen() {
  const theme = useTheme();
  const { t, loc } = useTranslation();

  return (
    <Screen scroll>
      <ScreenHeader title={t('projects.title')} />
      {PROJECTS.map((p) => (
        <Card key={p.id}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <Badge label={`${t('learn.level')} ${p.level}`} tone="primary" />
            <Badge label="Phase 8" tone="neutral" />
          </View>
          <Text variant="heading" style={{ marginTop: theme.spacing.xs }}>
            {loc(p.title)}
          </Text>
        </Card>
      ))}
    </Screen>
  );
}
