import { presetGenerator } from './preset';
import { PresetGeneratorSchema } from './schema';

import { joinPathFragments, readNxJson, readProjectConfiguration, Tree } from '@nx/devkit';
import { createTreeWithEmptyWorkspace } from '@nx/devkit/testing';

describe('preset generator', () => {
  let tree: Tree;
  const options: PresetGeneratorSchema = { ci: 'github' };

  beforeEach(async () => {
    tree = createTreeWithEmptyWorkspace({
      layout: 'apps-libs',
    });

    await presetGenerator(tree, options);
  });

  it('should have nx configuration done', async () => {
    const nxConfig = readNxJson(tree);

    expect(nxConfig).toBeDefined();

    expect(nxConfig?.analytics).toEqual(false);
    expect(nxConfig?.neverConnectToCloud).toEqual(true);
  });

  it('should have required files', async () => {
    const eslintFolderChildren = tree.children(joinPathFragments('tools', 'eslint'));

    expect(eslintFolderChildren).toContain('angular.config.mjs');

    for (const file of [
      '.gitattributes',
      '.nvmrc',
      '.dockerignore',
      '.prettierignore',
      'eslint.config.mjs',
      'dependency-cruiser.mjs',
      'commitlint.config.mjs',
      '.husky/pre-commit',
      '.husky/commit-msg',
    ]) {
      expect(tree.exists(file), file).toBeTruthy();
    }
  });

  it('should configure the package.json', async () => {
    const packageJson = JSON.parse(tree.read('package.json', 'utf-8') ?? '{}');

    expect(packageJson.packageManager).toMatch(/^pnpm@/);
    expect(packageJson.scripts['lint:deps']).toBeDefined();
    expect(packageJson.scripts['format:check']).toBeDefined();
    expect(packageJson['lint-staged']).toBeDefined();
    expect(packageJson.devDependencies['dependency-cruiser']).toBeDefined();
    expect(packageJson.devDependencies.husky).toBeDefined();
  });

  it('should have github ci configuration done', async () => {
    expect(tree.exists(joinPathFragments('.github', 'workflows', 'pull_request.yml'))).toBeTruthy();
  });
});
