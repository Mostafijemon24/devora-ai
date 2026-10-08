/**
 * jest-expo config for component/screen tests (React Native Testing Library).
 *
 * Pure-logic tests remain on vitest (test/**.test.ts). This runner is scoped to
 * screen/component rendering tests under src/**.__tests__/*.test.tsx.
 */
/** @type {import('jest').Config} */
module.exports = {
  preset: 'jest-expo',
  roots: ['<rootDir>/src'],
  testMatch: ['**/__tests__/**/*.test.tsx'],
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
    '^@devora/shared$': '<rootDir>/../../packages/shared/src/index.ts',
    '^@devora/curriculum$': '<rootDir>/../../packages/curriculum/src/index.ts',
  },
  // pnpm hoists every package under node_modules/.pnpm/<name>@<ver>/..., so the
  // transform allow-list is applied against that single .pnpm segment.
  transformIgnorePatterns: [
    'node_modules/.pnpm/(?!(jest-)?(react-native|@react-native|@react-navigation|expo|@expo|@unimodules|unimodules|@devora))',
  ],
};
