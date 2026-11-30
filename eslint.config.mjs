import nx from '@nx/eslint-plugin';
import jsonParser from 'jsonc-eslint-parser';

export default [
  ...nx.configs['flat/base'],
  ...nx.configs['flat/typescript'],
  ...nx.configs['flat/javascript'],
  {
    ignores: [
      '**/dist',
      '**/node_modules',
      '**/.angular',
      '**/.nx',
      '**/tmp',
      '**/vitest.config.*.timestamp*',
    ],
  },
  {
    files: [
      '**/*.ts',
      '**/*.tsx',
      '**/*.cts',
      '**/*.mts',
      '**/*.js',
      '**/*.jsx',
      '**/*.cjs',
      '**/*.mjs',
    ],
    rules: {
      // Layers, from the project tags: app -> ui, core (finer, folder-level rules: dependency-cruiser.mjs)
      '@nx/enforce-module-boundaries': [
        'error',
        {
          enforceBuildableLibDependency: true,
          allowCircularSelfDependency: true,
          // Shared ESLint configs live in the root project (tools/eslint)
          allow: [
            '^.*/eslint(\\.base)?\\.config\\.[cm]?js$',
            '^.*/tools/eslint/.*\\.config\\.[cm]?js$',
          ],
          depConstraints: [
            { sourceTag: 'app', onlyDependOnLibsWithTags: ['ui', 'core'] },
            { sourceTag: 'ui', onlyDependOnLibsWithTags: ['ui'] },
            { sourceTag: 'core', onlyDependOnLibsWithTags: ['core'] },
            { sourceTag: 'tooling', onlyDependOnLibsWithTags: ['tooling'] },
          ],
        },
      ],
    },
  },
  {
    files: ['**/*.json'],
    // Override or add rules here
    rules: {},
    languageOptions: {
      parser: jsonParser,
    },
  },
  {
    files: ['**/package.json', '**/generators.json'],
    rules: {
      '@nx/nx-plugin-checks': 'error',
    },
    languageOptions: {
      parser: jsonParser,
    },
  },
];
