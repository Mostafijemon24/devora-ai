import path from 'node:path';
import { defineConfig } from 'vitest/config';

/**
 * Mobile unit tests run in Node (no device/RN renderer). Native modules are
 * aliased to lightweight in-memory mocks so stores and services — the logic
 * that actually drives the app — can be tested deterministically.
 */
export default defineConfig({
  test: {
    environment: 'node',
    include: ['test/**/*.test.ts'],
  },
  resolve: {
    alias: [
      {
        find: '@react-native-async-storage/async-storage',
        replacement: path.resolve(__dirname, 'test/mocks/async-storage.ts'),
      },
      {
        find: 'expo-constants',
        replacement: path.resolve(__dirname, 'test/mocks/expo-constants.ts'),
      },
      { find: /^@\/(.*)$/, replacement: path.resolve(__dirname, 'src/$1') },
    ],
  },
});
