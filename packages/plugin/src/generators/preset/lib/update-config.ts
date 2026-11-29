import type { NormalizedOptions } from '../normalized-options';

import { updateNxJson, type Tree } from '@nx/devkit';

export function updateConfig(tree: Tree, options: NormalizedOptions) {
  updateNxJson(tree, {
    analytics: false,
    neverConnectToCloud: true,
  });
}
