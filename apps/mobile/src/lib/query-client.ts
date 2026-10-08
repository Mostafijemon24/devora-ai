import { deriveOnline } from '@devora/shared';
import { QueryClient, onlineManager } from '@tanstack/react-query';
import * as Network from 'expo-network';

// Pause/resume queries with real device connectivity (Section — offline).
onlineManager.setEventListener((setOnline) => {
  const subscription = Network.addNetworkStateListener((state) => {
    setOnline(deriveOnline(state.isConnected, state.isInternetReachable));
  });
  return () => subscription.remove();
});

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      retry: 2,
      refetchOnWindowFocus: false,
    },
  },
});
