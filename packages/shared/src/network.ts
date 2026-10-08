/**
 * Derives a single "online" boolean from a platform network state.
 *
 * Optimistic by design: a value is only treated as offline when the platform
 * explicitly reports `false`. `undefined`/`null` (unknown) is treated as
 * online so we never wrongly block a connected learner.
 */
export function deriveOnline(
  isConnected?: boolean | null,
  isInternetReachable?: boolean | null,
): boolean {
  if (isConnected === false) return false;
  if (isInternetReachable === false) return false;
  return true;
}
