import { formatTask } from '../../utils/format-task';
import { addCi } from './lib/add-ci';
import { addFiles } from './lib/add-files';
import { addPnpmConfig } from './lib/add-pnpm-config';
import { updateConfig } from './lib/update-config';
import type { NormalizedOptions } from './normalized-options';
import type { PresetGeneratorSchema } from './schema';

import { formatFiles, GeneratorCallback, runTasksInSerial, type Tree } from '@nx/devkit';

function normalizeOptions(schema: PresetGeneratorSchema): NormalizedOptions {
  return {
    ci: schema.ci,
  };
}

export async function presetGenerator(tree: Tree, options: PresetGeneratorSchema) {
  const tasks: GeneratorCallback[] = [];
  const normalizedOptions = normalizeOptions(options);

  addFiles(tree, normalizedOptions);
  addPnpmConfig(tree, normalizedOptions);
  tasks.push(updateConfig(tree, normalizedOptions));

  if (normalizedOptions.ci !== 'none') {
    addCi(tree, normalizedOptions);
  }

  await formatFiles(tree);
  // After the install: prettier is not available yet in a new workspace
  tasks.push(formatTask(tree, ['.']));

  return runTasksInSerial(...tasks);
}

export default presetGenerator;

export type { NormalizedOptions } from './normalized-options';
