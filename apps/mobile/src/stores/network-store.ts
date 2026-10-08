import { deriveOnline } from '@devora/shared';
import * as Network from 'expo-network';
import { create } from 'zustand';

interface NetworkStoreState {
  /** Optimistic connectivity flag (true until proven offline). */
  online: boolean;
  initialized: boolean;
  /** Subscribes to platform connectivity; returns an unsubscribe function. */
  initialize: () => () => void;
}

export const useNetworkStore = create<NetworkStoreState>((set) => ({
  online: true,
  initialized: false,
  initialize: () => {
    Network.getNetworkStateAsync()
      .then((state) =>
        set({ online: deriveOnline(state.isConnected, state.isInternetReachable), initialized: true }),
      )
      .catch(() => set({ initialized: true }));

    const subscription = Network.addNetworkStateListener((state) => {
      set({ online: deriveOnline(state.isConnected, state.isInternetReachable) });
    });
    return () => subscription.remove();
  },
}));

/** Non-hook accessor for services (e.g. the HTTP mentor/auth clients later). */
export function getIsOnline(): boolean {
  return useNetworkStore.getState().online;
}
