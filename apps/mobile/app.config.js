// Dynamic Expo config. Extends the static app.json and injects the API base URL
// from a build-time env var into `extra.apiBaseUrl`, which `src/config.ts` reads
// (Constants.expoConfig.extra.apiBaseUrl). This is the reliable path in this
// project: there is no babel-preset-expo env plugin configured, so bare
// `process.env.EXPO_PUBLIC_*` references do NOT inline into the bundle.
//
// Usage (staging build):
//   DEVORA_API_BASE_URL=https://staging-api.<domain> \
//     pnpm --filter @devora/mobile exec expo export --platform android ...
//
// When unset, apiBaseUrl stays undefined and the app runs in offline mock mode.
// Only a base URL is injected here — NEVER an API key or any secret.
module.exports = ({ config }) => {
  const apiBaseUrl =
    process.env.DEVORA_API_BASE_URL ??
    process.env.EXPO_PUBLIC_API_BASE_URL ??
    config.extra?.apiBaseUrl;

  return {
    ...config,
    extra: {
      ...config.extra,
      ...(apiBaseUrl ? { apiBaseUrl } : {}),
    },
  };
};
