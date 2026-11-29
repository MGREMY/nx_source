import type { NormalizedOptions } from '../normalized-options';

import { generateFiles, joinPathFragments, readProjectConfiguration, type Tree } from '@nx/devkit';

export function addDocker(tree: Tree, options: NormalizedOptions) {
  // Where the build writes the application (dist/apps/<name> with the apps/libs layout)
  const outputPath = joinPathFragments(
    readProjectConfiguration(tree, options.name).targets?.['build']?.options?.outputPath ??
      joinPathFragments('dist', 'apps', options.name)
  );

  generateFiles(tree, joinPathFragments(__dirname, '_files', 'add-docker'), `.`, {
    tmpl: '',
    ...options,
    outputPath,
  });

  // The image workflow is only added to workspaces using GitHub Actions (preset with `ci: github`)
  if (tree.exists(joinPathFragments('.github', 'workflows'))) {
    generateFiles(tree, joinPathFragments(__dirname, '_files', 'add-docker-ci'), `.`, {
      tmpl: '',
      ...options,
    });
  }
}
