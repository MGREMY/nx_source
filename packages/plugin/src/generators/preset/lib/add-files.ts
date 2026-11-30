import type { NormalizedOptions } from '../normalized-options';

import { generateFiles, joinPathFragments, type Tree } from '@nx/devkit';

export function addFiles(tree: Tree, options: NormalizedOptions) {
  generateFiles(tree, joinPathFragments(__dirname, '_files', 'add-files'), '.', { tmpl: '' });

  // dependency-cruiser (lint:deps) reads both folders: they must exist before the first library
  for (const folder of ['apps', 'libs']) {
    if (!tree.exists(folder)) {
      tree.write(joinPathFragments(folder, '.gitkeep'), '');
    }
  }
}
