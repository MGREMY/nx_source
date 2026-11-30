import { formatTask } from '../../utils/format-task';
import { addAngularApp } from './lib/add-angular-app';
import { addDocker } from './lib/add-docker';
import { addMgremy } from './lib/add-mgremy';
import { updateTasks } from './lib/update-tasks';
import type { NormalizedOptions } from './normalized-options';
import type { AppGeneratorSchema } from './schema';

import {
  addDependenciesToPackageJson,
  formatFiles,
  GeneratorCallback,
  joinPathFragments,
  names,
  readJson,
  readJsonFile,
  runTasksInSerial,
  type Tree,
} from '@nx/devkit';

/** The @mgremy packages are released together (fixed versions): use the version of this plugin */
const mgremyVersion = `^${readJsonFile<{ version: string }>(joinPathFragments(__dirname, '..', '..', '..', 'package.json')).version}`;

/** Coverage provider of `test --coverage`: same range as the vitest installed by the Angular application generator */
function addCoverageProvider(tree: Tree): GeneratorCallback {
  const packageJson = readJson(tree, 'package.json');
  const vitestVersion = packageJson.devDependencies?.vitest ?? packageJson.dependencies?.vitest;

  return vitestVersion
    ? addDependenciesToPackageJson(tree, {}, { '@vitest/coverage-v8': vitestVersion })
    : () => undefined;
}

function normalizeOptions(schema: AppGeneratorSchema): NormalizedOptions {
  return {
    ...names(schema.name),
    tags: schema.tags ?? 'app',
    prefix: schema.prefix ?? 'app',
    skipFormat: schema.skipFormat ?? false,
  };
}

export async function appGenerator(tree: Tree, options: AppGeneratorSchema) {
  const tasks: GeneratorCallback[] = [];
  const normalizedOptions = normalizeOptions(options);

  tasks.push(
    addDependenciesToPackageJson(
      tree,
      {
        /* tailwind */
        tailwindcss: '^4.3.0',
        '@tailwindcss/postcss': '^4.3.0',
        postcss: '^8.5.0',

        /* mgremy */
        'ng-primitives': '^0.131.2',
        '@mgremy/core': mgremyVersion,
        '@mgremy/styles': mgremyVersion,
        '@mgremy/ng-primitives': mgremyVersion,
        '@mgremy/ng-primitives-extended': mgremyVersion,

        /* other */
        zod: '^4.4.3',
        '@ngx-translate/core': '^18.0.0',
        '@ngx-translate/http-loader': '^18.0.0',
        '@ng-icons/core': '^33.1.0',
        '@ng-icons/heroicons': '^33.1.0',
        'class-variance-authority': '^0.7.1',
        clsx: '^2.1.1',
        'tailwind-merge': '^3.7.0',
      },
      {}
    )
  );

  await addAngularApp(tree, normalizedOptions);
  tasks.push(addCoverageProvider(tree));

  addDocker(tree, normalizedOptions);
  addMgremy(tree, normalizedOptions);
  updateTasks(tree, normalizedOptions);

  if (!normalizedOptions.skipFormat) {
    await formatFiles(tree);
    // After the install: prettier may not be available yet in a new workspace
    tasks.push(formatTask(tree, ['.']));
  }

  return runTasksInSerial(...tasks);
}

export default appGenerator;

export type { NormalizedOptions } from './normalized-options';
