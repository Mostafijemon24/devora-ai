import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text } from '@/components/ui';
import { useTranslation } from '@/i18n';
import { useNetworkStore } from '@/stores/network-store';
import { useTheme } from '@/theme';

/** App-wide banner shown while the device is offline. */
export function OfflineBanner() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();
  const online = useNetworkStore((s) => s.online);

  if (online) return null;

  return (
    <View
      style={{
        backgroundColor: theme.colors.warning,
        paddingTop: insets.top + theme.spacing.xs,
        paddingBottom: theme.spacing.xs,
        paddingHorizontal: theme.spacing.md,
      }}
    >
      <Text variant="caption" weight="medium" center style={{ color: '#1F2937' }}>
        {t('offline.banner')}
      </Text>
    </View>
  );
}
