/// <reference types="vitest" />

import analog from '@analogjs/platform';
import angular from '@analogjs/vite-plugin-angular';
import { nxReadySignal } from '@nx/vite/plugins/nx-ready-signal.plugin';
import { defineConfig, Plugin } from 'vite';

import { readFileSync } from 'fs';

function sourceQueryPlugin(): Plugin {
  return {
    name: 'source-query-plugin',
    transform(code: string, id: string) {
      // Check if the import has a ?source query
      if (id.match(/[?&]source/)) {
        // Get the source file path
        const source = readFileSync(id.split('?')[0]).toString();

        // Replace the import statement with a string literal
        code = `export default \`${source
          .replace(/\\/g, '\\\\')
          .replace(/`/g, '\\`')
          .replace(/\$\{/g, '\\${')}\`;`;
      }
      return code;
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  return {
    root: __dirname,
    base: '/',
    resolve: {
      tsconfigPaths: true,
    },
    server: {
      fs: {
        allow: ['../..'],
      },
    },
    build: {
      target: ['es2020'],
    },
    plugins: [
      analog({
        content: {
          highlighter: 'shiki',
          shikiOptions: {
            highlight: {
              themes: {
                light: 'material-theme-lighter',
                dark: 'material-theme-darker',
              },
            },
            highlighter: {
              additionalLangs: ['bash'],
              themes: ['material-theme-lighter', 'material-theme-darker'],
            },
          },
        },
      }),
      // Analog 3 reads these options from angular() only: analog() silently ignores them
      angular({
        liveReload: true,
        fileReplacements: [
          {
            replace: 'apps/documentation/src/environments/environment.ts',
            with: `apps/documentation/src/environments/environment.${mode}.ts`,
          },
        ],
      }),
      sourceQueryPlugin(),
      nxReadySignal(),
    ],
    define: {
      'import.meta.vitest': mode !== 'production',
    },
  };
});
