import * as Clipboard from 'expo-clipboard';
import { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { useTheme } from '@/theme';
import { useTranslation } from '@/i18n';
import { Text } from './text';

export interface CodeBlockProps {
  code: string;
  language?: string;
}

/**
 * Monospaced code block with a copy button (Section 21).
 * Full syntax highlighting is added in a later phase; this keeps the
 * surface intentional and dependency-light for now.
 */
export function CodeBlock({ code, language }: CodeBlockProps) {
  const theme = useTheme();
  const { language: uiLang } = useTranslation();
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    await Clipboard.setStringAsync(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <View
      style={{
        backgroundColor: theme.scheme === 'dark' ? '#0B1220' : '#0F172A',
        borderRadius: theme.radius.md,
        overflow: 'hidden',
      }}
    >
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingHorizontal: theme.spacing.md,
          paddingVertical: theme.spacing.sm,
          borderBottomWidth: 1,
          borderBottomColor: 'rgba(255,255,255,0.08)',
        }}
      >
        <Text variant="caption" style={{ color: '#94A3B8' }}>
          {language ?? 'code'}
        </Text>
        <Pressable onPress={onCopy} accessibilityRole="button" hitSlop={8}>
          <Text variant="caption" weight="medium" style={{ color: '#A5B4FC' }}>
            {copied ? (uiLang === 'bn' ? 'কপি হয়েছে ✓' : 'Copied ✓') : uiLang === 'bn' ? 'কপি' : 'Copy'}
          </Text>
        </Pressable>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <Text
          variant="code"
          style={{
            color: '#E2E8F0',
            padding: theme.spacing.md,
            lineHeight: 20,
          }}
        >
          {code}
        </Text>
      </ScrollView>
    </View>
  );
}
