import { defineConfig } from 'vitest/config';

/**
 * API unit tests run in Node and exercise plain business-logic classes directly
 * (no Nest bootstrap, no DB, no network). Controllers/modules are thin wrappers
 * verified by typecheck; the testable logic lives in decorator-free services.
 */
export default defineConfig({
  test: {
    environment: 'node',
    include: ['test/**/*.test.ts'],
  },
});
