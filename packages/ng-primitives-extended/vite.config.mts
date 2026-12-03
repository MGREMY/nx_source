/// <reference types="vitest" />
import angular from '@analogjs/vite-plugin-angular';
import tsconfigPaths from 'vite-tsconfig-paths';
import { defineConfig } from 'vitest/config';

export default defineConfig(() => ({
  root: import.meta.dirname,
  cacheDir: '../../node_modules/.vite/packages/ng-primitives-extended',
  plugins: [
    angular({ tsconfig: `${import.meta.dirname}/tsconfig.spec.json` }),
    tsconfigPaths({ root: '../..' }),
  ],
  test: {
    name: 'ng-primitives-extended',
    watch: false,
    globals: true,
    environment: 'jsdom',
    setupFiles: ['src/test-setup.ts'],
    include: ['**/*.spec.ts'],
    reporters: ['default'],
    coverage: {
      reportsDirectory: '../../coverage/packages/ng-primitives-extended',
      provider: 'v8' as const,
      // Cobertura: uploaded to Codecov by the CI
      reporter: ['text-summary', 'html', 'cobertura'],
      // Every source file, tested or not (secondary entry points included)
      include: ['**/src/**/*.ts'],
      exclude: ['**/*.spec.ts', '**/test-setup.ts', '**/index.ts'],
    },
  },
}));
