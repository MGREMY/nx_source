import type { NormalizedOptions } from '../normalized-options';

import { type Tree } from '@nx/devkit';

const PNPM_WORKSPACE = 'pnpm-workspace.yaml';

/**
 * pnpm (>= 10) refuses to install until the build scripts of the dependencies are allowed or denied. The workspace
 * does not need any of them: they are denied, which also keeps the install reproducible.
 */
const DENIED_BUILDS = [
  '@parcel/watcher',
  '@swc/core',
  'esbuild',
  'less',
  'lmdb',
  'msgpackr-extract',
  'nx',
  'unrs-resolver',
];

const quote = (name: string) => (/^[a-z0-9-]+$/.test(name) ? name : `'${name}'`);
const unquote = (name: string) => name.replace(/^['"]|['"]$/g, '');

/**
 * Writes the `allowBuilds` block of pnpm-workspace.yaml. An existing block is completed: a choice already made
 * (`true` / `false`) is kept, a pending one (pnpm writes `set this to true or false`) is denied.
 */
export function addPnpmConfig(tree: Tree, options: NormalizedOptions) {
  const lines = (tree.read(PNPM_WORKSPACE, 'utf-8') ?? '').split('\n');
  const start = lines.findIndex((line) => /^allowBuilds:\s*$/.test(line));

  const builds = new Map<string, string>();
  let end = start;

  if (start !== -1) {
    end = start + 1;
    while (end < lines.length && /^\s+\S/.test(lines[end])) {
      const match = /^\s+(.+?):\s*(.*)$/.exec(lines[end]);
      if (match) builds.set(unquote(match[1]), match[2] === 'true' ? 'true' : 'false');
      end++;
    }
  }

  for (const name of DENIED_BUILDS) {
    if (!builds.has(name)) builds.set(name, 'false');
  }

  const block = [
    'allowBuilds:',
    ...[...builds.entries()]
      .sort(([a], [b]) => unquote(a).localeCompare(unquote(b)))
      .map(([name, value]) => `  ${quote(name)}: ${value}`),
  ];

  const content =
    start === -1
      ? [...lines.filter((line, index) => line !== '' || index < lines.length - 1), ...block]
      : [...lines.slice(0, start), ...block, ...lines.slice(end)];

  tree.write(PNPM_WORKSPACE, `${content.join('\n').replace(/\n+$/, '')}\n`);
}
