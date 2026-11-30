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
    expect(nxConfig?.workspaceLayout).toEqual({ appsDir: 'apps', libsDir: 'libs' });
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
      'apps',
      'libs',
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
    expect(packageJson.devDependencies['@nx/eslint-plugin']).toBeDefined();
    expect(packageJson.devDependencies.eslint).toBeDefined();
  });

  it('should create the apps and libs folders when missing', async () => {
    tree = createTreeWithEmptyWorkspace();
    await presetGenerator(tree, options);

    expect(tree.exists('apps/.gitkeep')).toBeTruthy();
    expect(tree.exists('libs/.gitkeep')).toBeTruthy();
  });

  it('should deny the dependency build scripts for pnpm', async () => {
    expect(tree.read('pnpm-workspace.yaml', 'utf-8')).toContain('allowBuilds:');
    expect(tree.read('pnpm-workspace.yaml', 'utf-8')).toContain('nx: false');
  });

  it('should keep the existing pnpm-workspace.yaml content', async () => {
    tree = createTreeWithEmptyWorkspace({ layout: 'apps-libs' });
    tree.write('pnpm-workspace.yaml', "packages:\n  - 'packages/*'");
    await presetGenerator(tree, options);

    const content = tree.read('pnpm-workspace.yaml', 'utf-8') ?? '';

    expect(content).toContain("packages:\n  - 'packages/*'\nallowBuilds:");
    expect(content.match(/^allowBuilds:/gm)).toHaveLength(1);
  });

  it('should complete the allowBuilds block written by pnpm, keeping the choices already made', async () => {
    tree = createTreeWithEmptyWorkspace({ layout: 'apps-libs' });
    tree.write(
      'pnpm-workspace.yaml',
      "packages:\n  - 'packages/*'\nallowBuilds:\n  '@parcel/watcher': set this to true or false\n  esbuild: true\n"
    );
    await presetGenerator(tree, options);

    const content = tree.read('pnpm-workspace.yaml', 'utf-8') ?? '';

    expect(content).toContain("'@parcel/watcher': false");
    expect(content).toContain('esbuild: true');
    expect(content).toContain('nx: false');
    expect(content).not.toContain('set this to');
    expect(content.match(/^allowBuilds:/gm)).toHaveLength(1);
  });

  it('should have github ci configuration done', async () => {
    expect(tree.exists(joinPathFragments('.github', 'workflows', 'pull_request.yml'))).toBeTruthy();
    expect(tree.exists(joinPathFragments('.github', 'workflows', 'reusable_codecov.yml'))).toBeTruthy();
    expect(tree.read('codecov.yml', 'utf-8')).toContain('carryforward: true');
  });

  it('should report the test coverage in Cobertura', async () => {
    expect(readNxJson(tree)?.targetDefaults?.['@angular/build:unit-test']?.options?.coverageReporters).toContain(
      'cobertura'
    );
  });
});
