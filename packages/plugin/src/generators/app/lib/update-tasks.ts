import type { NormalizedOptions } from '../normalized-options';

import { getWorkspaceLayout, joinPathFragments, updateJson, type Tree } from '@nx/devkit';

/** The application is served under /app/: the BFF gateway routes /app/** to the front */
export const BASE_HREF = '/app/';

export function updateTasks(tree: Tree, options: NormalizedOptions) {
  const appDir = joinPathFragments(getWorkspaceLayout(tree).appsDir, options.name);

  updateJson(tree, joinPathFragments(appDir, 'project.json'), (projectJson) => {
    projectJson.targets = projectJson.targets ?? {};

    delete projectJson.targets['serve-static'];
    // Inferred by the @nx/eslint/plugin
    delete projectJson.targets['lint'];

    const build = projectJson.targets.build;
    build.options.baseHref = BASE_HREF;
    build.options.assets = [
      {
        glob: '**/*',
        input: joinPathFragments(appDir, 'public'),
        output: '.',
      },
    ];
    build.options.styles = [joinPathFragments(appDir, 'src', 'styles', 'styles.css')];
    build.configurations.production.fileReplacements = [
      {
        replace: joinPathFragments(appDir, 'src', 'environments', 'environment.ts'),
        with: joinPathFragments(appDir, 'src', 'environments', 'environment.production.ts'),
      },
    ];
    build.configurations.development.fileReplacements = [
      {
        replace: joinPathFragments(appDir, 'src', 'environments', 'environment.ts'),
        with: joinPathFragments(appDir, 'src', 'environments', 'environment.development.ts'),
      },
    ];
    build.defaultConfiguration = 'production';

    // The @mgremy libraries weigh in the initial bundle
    const initialBudget = build.configurations.production.budgets?.find(
      (budget: { type: string }) => budget.type === 'initial'
    );
    if (initialBudget) initialBudget.maximumWarning = '650kb';

    const serve = projectJson.targets.serve;
    serve.options = { ...serve.options, servePath: BASE_HREF };
    serve.configurations.production.buildTarget = `${options.name}:build:production`;
    serve.configurations.development.buildTarget = `${options.name}:build:development`;
    serve.defaultConfiguration = 'development';

    projectJson.targets.test = {
      executor: '@angular/build:unit-test',
      options: {
        buildTarget: `${options.name}:build:development`,
        tsConfig: joinPathFragments(appDir, 'tsconfig.spec.json'),
        watch: false,
      },
    };

    return projectJson;
  });

  updateJson(tree, joinPathFragments(appDir, 'tsconfig.json'), (tsconfig) => {
    tsconfig.angularCompilerOptions = {
      ...tsconfig.angularCompilerOptions,
      typeCheckHostBindings: true,
    };

    return tsconfig;
  });

  updateJson(tree, joinPathFragments(appDir, 'tsconfig.spec.json'), (tsconfig) => {
    tsconfig.include = ['src/**/*.spec.ts', 'src/**/*.d.ts'];

    return tsconfig;
  });

  // The translation service keeps <html lang> in sync with the current language
  const indexPath = joinPathFragments(appDir, 'src', 'index.html');
  const index = tree.read(indexPath, 'utf-8');
  if (index) {
    tree.write(
      indexPath,
      index
        .replace('<html lang="en">', '<html lang="en-US">')
        .replace(
          '<meta charset="utf-8" />',
          `<meta charset="utf-8" />\n    <meta name="description" content="${options.name}" />`
        )
    );
  }

  // One alias per application (`@<app-name>/*`): tsconfig.base.json paths are shared by every project
  updateJson(tree, 'tsconfig.base.json', (tsconfig) => {
    tsconfig.compilerOptions = tsconfig.compilerOptions ?? {};
    // Signals and inject(): no decorator metadata needed; ES2023 for the array methods (toSorted, findLast...)
    delete tsconfig.compilerOptions.emitDecoratorMetadata;
    tsconfig.compilerOptions.lib = ['dom', 'es2023'];
    tsconfig.compilerOptions.paths = {
      ...tsconfig.compilerOptions.paths,
      // Leading ./: non-relative paths require a baseUrl
      [`@${options.name}/*`]: [`./${joinPathFragments(appDir, 'src', 'app', '*')}`],
    };

    return tsconfig;
  });
}
