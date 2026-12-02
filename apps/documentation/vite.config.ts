/// <reference types="vitest" />

import analog, { PrerenderContentFile } from '@analogjs/platform';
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
        ssr: false,
        static: true,
        liveReload: true,
        fileReplacements: [
          {
            replace: 'apps/documentation/src/environments/environment.ts',
            with: `apps/documentation/src/environments/environment.${mode}.ts`,
          },
        ],
        prerender: {
          routes: [
            '/',
            '/browse',
            {
              contentDir: 'src/content/browse',
              transform: (file: PrerenderContentFile) => `/browse/${file.name}`,
              staticData: true,
            },
            {
              contentDir: 'src/content/documentation',
              recursive: true,
              transform: (file: PrerenderContentFile) => {
                if (file.attributes['attrOnly']) {
                  return false;
                }

                if (file.name === 'index') {
                  return `/documentation/${file.relativePath}`;
                }

                return file.relativePath
                  ? `/documentation/${file.relativePath}/${file.name}`
                  : `/documentation/${file.relativePath}`;
              },
              staticData: true,
            },
          ],
          discover: true,
        },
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
      sourceQueryPlugin(),
    ],
    define: {
      'import.meta.vitest': mode !== 'production',
    },
  };
});
