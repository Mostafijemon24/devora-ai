import { View } from 'react-native';
import { ScreenHeader } from '@/components/screen-header';
import { Badge, Card, Screen, Text } from '@/components/ui';
import { useTranslation, type StringKey } from '@/i18n';
import { useTheme } from '@/theme';

interface Category {
  key: StringKey;
  emoji: string;
  phase: string;
}

const CATEGORIES: Category[] = [
  { key: 'practice.quiz', emoji: '❓', phase: 'Phase 6' },
  { key: 'practice.coding', emoji: '💻', phase: 'Phase 7' },
  { key: 'practice.debugging', emoji: '🐞', phase: 'Phase 7' },
  { key: 'practice.output', emoji: '🔮', phase: 'Phase 6' },
  { key: 'practice.interview', emoji: '🎤', phase: 'Phase 9' },
  { key: 'practice.flashcards', emoji: '🗂️', phase: 'Phase 7' },
];

export default function PracticeScreen() {
  const theme = useTheme();
  const { t } = useTranslation();

  return (
    <Screen scroll>
      <ScreenHeader title={t('practice.title')} />
      {CATEGORIES.map((cat) => (
        <Card key={cat.key}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: theme.spacing.md }}>
              <Text style={{ fontSize: 24 }}>{cat.emoji}</Text>
              <Text variant="heading">{t(cat.key)}</Text>
            </View>
            <Badge label={cat.phase} tone="neutral" />
          </View>
        </Card>
      ))}
    </Screen>
  );
}
