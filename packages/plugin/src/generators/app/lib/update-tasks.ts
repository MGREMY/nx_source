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

    const serve = projectJson.targets.serve;
    serve.options = { ...serve.options, servePath: BASE_HREF };
    serve.configurations.production.buildTarget = `${options.name}:build:production`;
    serve.configurations.development.buildTarget = `${options.name}:build:development`;
    serve.defaultConfiguration = 'development';

    return projectJson;
  });

  // One alias per application (`@<app-name>/*`): tsconfig.base.json paths are shared by every project
  updateJson(tree, 'tsconfig.base.json', (tsconfig) => {
    tsconfig.compilerOptions = tsconfig.compilerOptions ?? {};
    tsconfig.compilerOptions.paths = {
      ...tsconfig.compilerOptions.paths,
      [`@${options.name}/*`]: [joinPathFragments(appDir, 'src', 'app', '*')],
    };

    return tsconfig;
  });
}
