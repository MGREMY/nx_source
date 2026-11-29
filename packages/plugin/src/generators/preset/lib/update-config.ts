import type { NormalizedOptions } from '../normalized-options';

import {
  addDependenciesToPackageJson,
  GeneratorCallback,
  readNxJson,
  updateJson,
  updateNxJson,
  type Tree,
} from '@nx/devkit';

export function updateConfig(tree: Tree, options: NormalizedOptions): GeneratorCallback {
  const nxJson = readNxJson(tree) ?? {};
  const plugins = (nxJson.plugins ?? []).filter(
    (plugin) => (typeof plugin === 'string' ? plugin : plugin.plugin) !== '@nx/playwright/plugin'
  );

  updateNxJson(tree, {
    ...nxJson,
    analytics: false,
    neverConnectToCloud: true,
    namedInputs: {
      default: ['{projectRoot}/**/*', 'sharedGlobals'],
      production: [
        'default',
        '!{projectRoot}/eslint.config.mjs',
        '!{projectRoot}/**/*.spec.ts',
        '!{projectRoot}/tsconfig.spec.json',
      ],
      sharedGlobals: [],
    },
    // Lint targets are inferred from the eslint.config.mjs of each project
    plugins: plugins.some((plugin) => (typeof plugin === 'string' ? plugin : plugin.plugin) === '@nx/eslint/plugin')
      ? plugins
      : [...plugins, { plugin: '@nx/eslint/plugin', options: { targetName: 'lint' } }],
    generators: {
      ...nxJson.generators,
      '@nx/angular:application': {
        e2eTestRunner: 'none',
        linter: 'eslint',
        style: 'css',
        unitTestRunner: 'vitest-angular',
      },
      '@nx/angular:library': {
        linter: 'eslint',
        unitTestRunner: 'vitest-angular',
      },
      '@nx/angular:component': {
        style: 'css',
      },
    },
  });

  updateJson(tree, 'package.json', (packageJson) => {
    packageJson.scripts = {
      ...packageJson.scripts,
      '_:dependency-graph':
        'depcruise apps libs --config dependency-cruiser.mjs --output-type dot | dot -T svg > dependency-graph.svg',
      'all:build': 'nx run-many --target build --all',
      'all:lint': 'nx run-many --target lint --all',
      'all:test': 'nx run-many --target test --all',
      format: 'prettier --write .',
      'format:check': 'prettier --check .',
      'lint:deps': 'depcruise apps libs --config dependency-cruiser.mjs',
      prepare: 'husky',
    };
    packageJson['lint-staged'] = {
      '*.{ts,html}': ['eslint --flag v10_config_lookup_from_file --fix', 'prettier --write --ignore-unknown'],
      '!(*.ts|*.html)': 'prettier --write --ignore-unknown',
    };
    packageJson.packageManager = 'pnpm@11.15.1';
    packageJson.engines = { node: '^22.22.2 || ^24.15.0 || >=26.0.0' };

    return packageJson;
  });

  return addDependenciesToPackageJson(
    tree,
    {},
    {
      '@commitlint/cli': '^20.4.3',
      '@commitlint/config-conventional': '^20.4.3',
      'dependency-cruiser': '^17.3.8',
      husky: '^9.1.7',
      'lint-staged': '^17.0.8',
    }
  );
}
