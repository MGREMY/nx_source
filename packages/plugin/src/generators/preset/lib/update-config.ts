import type { NormalizedOptions } from '../normalized-options';

import {
  addDependenciesToPackageJson,
  GeneratorCallback,
  NX_VERSION,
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

  // A filtered (array) form is left untouched
  const unitTestDefaults = nxJson.targetDefaults?.['@angular/build:unit-test'];

  updateNxJson(tree, {
    ...nxJson,
    analytics: false,
    neverConnectToCloud: true,
    // apps/ and libs/: expected by the app generator, dependency-cruiser.mjs and the lint:deps script
    workspaceLayout: { appsDir: 'apps', libsDir: 'libs', ...nxJson.workspaceLayout },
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
    targetDefaults: {
      ...nxJson.targetDefaults,
      // Tests of the apps and the libraries; `--coverage` writes coverage/<project>/ (Cobertura: uploaded to Codecov)
      '@angular/build:unit-test': Array.isArray(unitTestDefaults)
        ? unitTestDefaults
        : {
            ...unitTestDefaults,
            options: { ...unitTestDefaults?.options, coverageReporters: ['text-summary', 'html', 'cobertura'] },
          },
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
      '*.{ts,html}': ['eslint --fix', 'prettier --write --ignore-unknown'],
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
      // Lint: the @nx/eslint/plugin infers the lint targets from the eslint.config.mjs files
      '@nx/angular': NX_VERSION,
      '@nx/eslint': NX_VERSION,
      '@nx/eslint-plugin': NX_VERSION,
      'angular-eslint': '^22.0.0',
      // ESLint 10 finds the config from each linted file: lint-staged, run at the root, applies the project configs
      eslint: '^10.0.0',
      // First release supporting ESLint 10
      'typescript-eslint': '^8.56.0',
      '@commitlint/cli': '^20.4.3',
      '@commitlint/config-conventional': '^20.4.3',
      'dependency-cruiser': '^17.3.8',
      husky: '^9.1.7',
      prettier: '^3.6.2',
      'lint-staged': '^17.0.8',
    }
  );
}
