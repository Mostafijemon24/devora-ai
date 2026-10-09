import { SKILLS, getLessonBySlug, getProjectBySlug } from '@devora/curriculum';
import { type MentorMode, MODE_MODEL_TIER, levelFromXp } from '@devora/shared';
import { useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Badge, Button, Card, LanguageToggle, Text } from '@/components/ui';
import { MentorMessage } from '@/components/mentor-message';
import { skillMastery } from '@/lib/progress';
import { useTranslation, type StringKey } from '@/i18n';
import { useAuthStore } from '@/stores/auth-store';
import { useMentorStore } from '@/stores/mentor-store';
import { useNetworkStore } from '@/stores/network-store';
import { useProgressStore } from '@/stores/progress-store';
import { useTheme } from '@/theme';

const MODES: MentorMode[] = [
  'teacher',
  'socratic',
  'code_reviewer',
  'debugger',
  'project_mentor',
  'interviewer',
  'career_mentor',
];

export default function MentorScreen() {
  const theme = useTheme();
  const { t, loc, language } = useTranslation();
  const userId = useAuthStore((s) => s.session?.user.id);

  const mode = useMentorStore((s) => s.mode);
  const items = useMentorStore((s) => s.items);
  const sending = useMentorStore((s) => s.sending);
  const hints = useMentorStore((s) => s.hints);
  const error = useMentorStore((s) => s.error);
  const setMode = useMentorStore((s) => s.setMode);
  const send = useMentorStore((s) => s.send);
  const retry = useMentorStore((s) => s.retry);
  const clearError = useMentorStore((s) => s.clearError);
  const clearConversation = useMentorStore((s) => s.clearConversation);
  const logout = useAuthStore((s) => s.logout);

  const lessons = useProgressStore((s) => s.lessons);
  const mistakes = useProgressStore((s) => s.mistakes);
  const xp = useProgressStore((s) => s.xp);
  const online = useNetworkStore((s) => s.online);

  const [text, setText] = useState('');
  const scrollRef = useRef<ScrollView>(null);

  // --- Live context summary (the differentiator, made visible) --------------
  let weak = 0;
  let strong = 0;
  for (const skill of SKILLS) {
    const m = skillMastery(skill.id, lessons);
    if (m.total === 0) continue;
    if (m.percent >= 100) strong += 1;
    else if (m.percent < 60) weak += 1;
  }
  const level = levelFromXp(xp);
  const currentLesson = hints.currentLessonSlug ? getLessonBySlug(hints.currentLessonSlug) : undefined;
  const currentProject = hints.currentProjectSlug
    ? getProjectBySlug(hints.currentProjectSlug)
    : undefined;

  const onSend = async () => {
    if (!userId) return;
    const value = text;
    setText('');
    await send(userId, value, language);
  };

  // Localized, safe copy for each failure kind (never the raw exception).
  const errorMessage = ((): string => {
    if (!error) return '';
    switch (error.kind) {
      case 'auth':
        return t('mentor.error.auth');
      case 'rateLimit':
        return error.retryAfterSeconds
          ? `${t('mentor.error.rateLimit')} ${t('mentor.error.rateLimitWait')} ${error.retryAfterSeconds} ${t('mentor.error.seconds')}.`
          : t('mentor.error.rateLimit');
      case 'network':
        return t('mentor.error.network');
      case 'provider':
      default:
        return t('mentor.error.provider');
    }
  })();

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: theme.colors.background }}
      edges={['top', 'left', 'right']}
    >
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Header */}
        <View style={{ paddingHorizontal: theme.spacing.lg, paddingTop: theme.spacing.md, gap: theme.spacing.sm }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <LanguageToggle />
            <Pressable onPress={() => userId && clearConversation(userId)} hitSlop={8}>
              <Text variant="caption" color="primary">
                {t('mentor.clear')}
              </Text>
            </Pressable>
          </View>
          <Text variant="title">{t('mentor.title')}</Text>
        </View>

        {/* Mode selector */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: theme.spacing.lg, gap: theme.spacing.sm, paddingVertical: theme.spacing.sm }}
        >
          {MODES.map((m) => {
            const active = m === mode;
            return (
              <Pressable
                key={m}
                onPress={() => setMode(m)}
                style={{
                  paddingVertical: theme.spacing.sm,
                  paddingHorizontal: theme.spacing.md,
                  borderRadius: theme.radius.full,
                  borderWidth: 1,
                  borderColor: active ? theme.colors.primary : theme.colors.border,
                  backgroundColor: active ? theme.colors.primarySoft : theme.colors.surface,
                }}
              >
                <Text
                  variant="label"
                  color={active ? 'primary' : 'textSecondary'}
                  weight={active ? 'semibold' : 'medium'}
                >
                  {t(`mentor.mode.${m}` as StringKey)}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* Messages */}
        <ScrollView
          ref={scrollRef}
          onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: true })}
          contentContainerStyle={{
            paddingHorizontal: theme.spacing.lg,
            paddingBottom: theme.spacing.lg,
            gap: theme.spacing.md,
          }}
        >
          {/* Context card */}
          <Card>
            <Text variant="label" color="textSecondary">
              🧠 {t('mentor.context.title')}
            </Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing.xs }}>
              <Badge label={`${t('mentor.context.level')} ${level}`} tone="primary" />
              <Badge label={`${t('mentor.context.weak')}: ${weak || t('mentor.context.none')}`} tone={weak ? 'warning' : 'neutral'} />
              <Badge label={`${t('mentor.context.strong')}: ${strong || t('mentor.context.none')}`} tone={strong ? 'success' : 'neutral'} />
              <Badge label={`${t('mentor.context.mistakes')}: ${mistakes.length || t('mentor.context.none')}`} tone={mistakes.length ? 'warning' : 'neutral'} />
            </View>
            {currentLesson ? (
              <Text variant="caption" color="textMuted">
                {t('mentor.context.lesson')}: {loc(currentLesson.title)}
              </Text>
            ) : null}
            {currentProject ? (
              <Text variant="caption" color="textMuted">
                {t('mentor.context.project')}: {loc(currentProject.title)}
              </Text>
            ) : null}
            <View style={{ flexDirection: 'row', gap: theme.spacing.xs, alignItems: 'center' }}>
              <Badge label={MODE_MODEL_TIER[mode]} tone="neutral" />
              {!online ? <Badge label={t('offline.mentorNote')} tone="warning" /> : null}
            </View>
          </Card>

          {items.length === 0 ? (
            <Text variant="caption" color="textMuted" center style={{ marginTop: theme.spacing.lg }}>
              {t('mentor.emptyChat')}
            </Text>
          ) : (
            items.map((item) =>
              item.role === 'user' ? (
                <View
                  key={item.id}
                  style={{
                    alignSelf: 'flex-end',
                    maxWidth: '85%',
                    backgroundColor: theme.colors.primary,
                    borderRadius: theme.radius.lg,
                    paddingVertical: theme.spacing.sm,
                    paddingHorizontal: theme.spacing.md,
                  }}
                >
                  <Text color="primaryText">{item.text}</Text>
                </View>
              ) : (
                <View key={item.id} style={{ maxWidth: '95%' }}>
                  <MentorMessage response={item.response} />
                </View>
              ),
            )
          )}

          {sending ? (
            <Text variant="caption" color="textMuted">
              {t('mentor.thinking')}
            </Text>
          ) : null}

          {error ? (
            <Card
              style={{
                borderColor: theme.colors.danger,
                borderWidth: 1,
                gap: theme.spacing.sm,
              }}
            >
              <Text color="danger" weight="semibold">
                {errorMessage}
              </Text>
              <View style={{ flexDirection: 'row', gap: theme.spacing.sm }}>
                {error.kind === 'auth' ? (
                  <Button
                    label={t('mentor.error.reauth')}
                    variant="danger"
                    onPress={() => logout()}
                  />
                ) : (
                  <Button
                    label={t('mentor.error.retry')}
                    variant="secondary"
                    onPress={() => retry()}
                    loading={sending}
                    disabled={sending}
                  />
                )}
                <Button label={t('mentor.error.dismiss')} variant="ghost" onPress={clearError} />
              </View>
            </Card>
          ) : null}

          <Text variant="caption" color="textMuted" center>
            {t('mentor.devNote')}
          </Text>
        </ScrollView>

        {/* Input */}
        <View
          style={{
            flexDirection: 'row',
            gap: theme.spacing.sm,
            alignItems: 'flex-end',
            paddingHorizontal: theme.spacing.lg,
            paddingTop: theme.spacing.sm,
            paddingBottom: theme.spacing.md,
            borderTopWidth: 1,
            borderTopColor: theme.colors.border,
            backgroundColor: theme.colors.background,
          }}
        >
          <TextInput
            value={text}
            onChangeText={setText}
            placeholder={t('mentor.placeholder')}
            placeholderTextColor={theme.colors.textMuted}
            multiline
            style={{
              flex: 1,
              maxHeight: 120,
              borderWidth: 1,
              borderColor: theme.colors.border,
              borderRadius: theme.radius.md,
              paddingHorizontal: theme.spacing.md,
              paddingVertical: theme.spacing.sm,
              color: theme.colors.text,
              backgroundColor: theme.colors.surface,
              fontSize: theme.fontSize.base,
            }}
          />
          <Button
            label={mode === 'debugger' && items.length > 0 ? t('mentor.anotherHint') : t('mentor.send')}
            onPress={onSend}
            loading={sending}
            disabled={text.trim() === ''}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
