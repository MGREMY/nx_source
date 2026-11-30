import { GeneratorCallback, getPackageManagerCommand, logger, type Tree } from '@nx/devkit';

import { execSync } from 'child_process';

/**
 * Formats files with the workspace prettier, once the dependencies are installed.
 *
 * `formatFiles()` only formats when prettier is already installed, which is not the case in a new workspace: without
 * this task, the generated files would fail the `format:check` CI step.
 */
export function formatTask(tree: Tree, paths: string[]): GeneratorCallback {
  return () => {
    try {
      execSync(
        `${getPackageManagerCommand().exec} prettier --write --ignore-unknown ${paths.map((path) => `"${path}"`).join(' ')}`,
        { cwd: tree.root, stdio: 'ignore' }
      );
    } catch {
      logger.warn('Could not format the generated files: run `prettier --write .`');
    }
  };
}
