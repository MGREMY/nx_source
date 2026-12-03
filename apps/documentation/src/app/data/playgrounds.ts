import { Type } from '@angular/core';

/**
 * A playground (src/playgrounds/<component>.ts): a component rendering the documented component, whose inputs are
 * bound in its template as `[name]="name()"`. `directive` names the directive whose inputs the controls drive.
 */
export interface PlaygroundModule {
  default: Type<unknown>;
  directive?: string;
}

const modules = import.meta.glob<PlaygroundModule>('../../playgrounds/*.ts');
const sources = import.meta.glob<string>('../../playgrounds/*.ts', {
  import: 'default',
  query: '?source',
});

const path = (name: string): string => `../../playgrounds/${name}.ts`;

/**
 * Loads the playground of a component.
 * @param name Name of the component (`button`, `date-picker`...)
 * @returns The playground module, or undefined if the component has none
 */
export async function loadPlayground(name: string): Promise<PlaygroundModule | undefined> {
  return modules[path(name)]?.();
}

/**
 * Loads the template of the playground of a component, without its indentation.
 * @param name Name of the component
 * @returns The template, or an empty string if the component has no playground
 */
export async function loadPlaygroundTemplate(name: string): Promise<string> {
  const source = (await sources[path(name)]?.()) ?? '';
  const template = /template: `([\s\S]*?)`/.exec(source)?.[1] ?? '';
  const lines = template
    .split('\n')
    .filter((line, index, all) => line.trim() || (index > 0 && index < all.length - 1));
  const indent = Math.min(
    ...lines.filter((line) => line.trim()).map((line) => /^ */.exec(line)?.[0].length ?? 0)
  );

  return lines
    .map((line) => line.slice(indent))
    .join('\n')
    .trim();
}
