import type { LocalizedText, MentorMode } from '@devora/shared';
import { View } from 'react-native';
import { ScreenHeader } from '@/components/screen-header';
import { Badge, Card, Screen, Text } from '@/components/ui';
import { useTranslation } from '@/i18n';
import { useTheme } from '@/theme';

interface ModeInfo {
  mode: MentorMode;
  emoji: string;
  label: LocalizedText;
  description: LocalizedText;
}

const MODES: ModeInfo[] = [
  {
    mode: 'teacher',
    emoji: '👩‍🏫',
    label: { bn: 'শিক্ষক', en: 'Teacher' },
    description: { bn: 'যেকোনো concept সহজ করে বুঝিয়ে দেয়।', en: 'Explains any concept simply.' },
  },
  {
    mode: 'socratic',
    emoji: '🤔',
    label: { bn: 'সক্রেটিক মেন্টর', en: 'Socratic Mentor' },
    description: {
      bn: 'সরাসরি উত্তর না দিয়ে প্রশ্ন করে পথ দেখায়।',
      en: 'Guides with questions instead of answers.',
    },
  },
  {
    mode: 'code_reviewer',
    emoji: '🔍',
    label: { bn: 'কোড রিভিউয়ার', en: 'Code Reviewer' },
    description: {
      bn: 'তোমার কোডের মান, security ও readability যাচাই করে।',
      en: 'Reviews correctness, security and readability.',
    },
  },
  {
    mode: 'debugger',
    emoji: '🐞',
    label: { bn: 'ডিবাগার', en: 'Debugger' },
    description: {
      bn: 'root cause খুঁজে বের করতে সাহায্য করে।',
      en: 'Helps you find the root cause.',
    },
  },
  {
    mode: 'project_mentor',
    emoji: '🏗️',
    label: { bn: 'প্রজেক্ট মেন্টর', en: 'Project Mentor' },
    description: {
      bn: 'ধাপে ধাপে প্রজেক্ট তৈরিতে সাহায্য করে।',
      en: 'Supervises projects step by step.',
    },
  },
  {
    mode: 'interviewer',
    emoji: '🎤',
    label: { bn: 'ইন্টারভিউয়ার', en: 'Interviewer' },
    description: { bn: 'মক টেকনিক্যাল ইন্টারভিউ নেয়।', en: 'Runs mock technical interviews.' },
  },
  {
    mode: 'career_mentor',
    emoji: '🎯',
    label: { bn: 'ক্যারিয়ার মেন্টর', en: 'Career Mentor' },
    description: {
      bn: 'portfolio, resume ও job-readiness নিয়ে কাজ করে।',
      en: 'Helps with portfolio, resume and job-readiness.',
    },
  },
];

export default function MentorScreen() {
  const theme = useTheme();
  const { t, loc } = useTranslation();

  return (
    <Screen scroll>
      <ScreenHeader title={t('mentor.title')} />

      <Card elevated>
        <Text variant="heading">{t('mentor.askAnything')}</Text>
        <Text color="textSecondary">{t('mentor.comingSoon')}</Text>
      </Card>

      {MODES.map((m) => (
        <Card key={m.mode}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: theme.spacing.md }}>
            <Text style={{ fontSize: 24 }}>{m.emoji}</Text>
            <View style={{ flex: 1, gap: 2 }}>
              <Text variant="heading">{loc(m.label)}</Text>
              <Text variant="caption" color="textSecondary">
                {loc(m.description)}
              </Text>
            </View>
            <Badge label="Phase 9" tone="neutral" />
          </View>
        </Card>
      ))}
    </Screen>
  );
}
