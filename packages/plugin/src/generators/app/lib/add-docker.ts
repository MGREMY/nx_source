import type { NormalizedOptions } from '../normalized-options';

import { generateFiles, joinPathFragments, type Tree } from '@nx/devkit';

export function addDocker(tree: Tree, options: NormalizedOptions) {
  generateFiles(tree, joinPathFragments(__dirname, '_files', 'add-docker'), `.`, {
    tmpl: '',
    ...options,
  });

  // The image workflow is only added to workspaces using GitHub Actions (preset with `ci: github`)
  if (tree.exists(joinPathFragments('.github', 'workflows'))) {
    generateFiles(tree, joinPathFragments(__dirname, '_files', 'add-docker-ci'), `.`, {
      tmpl: '',
      ...options,
    });
  }
}
