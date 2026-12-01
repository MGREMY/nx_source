/** Metadata of a component group, written to tmp/ by the `component-metadata-generator` sync generator */
export type InputValue = string | number | boolean;

export interface ComponentInput {
  name: string;
  type: string;
  kind: 'enum' | 'boolean' | 'string' | 'number' | 'other';
  values?: InputValue[];
  required: boolean;
  description?: string;
  defaultValue?: string;
  deprecated?: string;
  see?: string[];
  forwardedFrom?: string;
  playground: boolean;
}

export interface ComponentOutput {
  name: string;
  type: string;
  description?: string;
  deprecated?: string;
  forwardedFrom?: string;
}

export interface ComponentDirective {
  name: string;
  type: 'component' | 'directive';
  selector: string;
  exportAs: string;
  slot?: string;
  description?: string;
  inputs: ComponentInput[];
  outputs: ComponentOutput[];
}

export interface ComponentGroup {
  name: string;
  package: string;
  project: string;
  directives: ComponentDirective[];
}

const metadataFiles = import.meta.glob<string>('../../../../../tmp/packages/**/metadata/*.json', {
  import: 'default',
  query: '?source',
  eager: false,
});

/**
 * Loads the metadata of a component group.
 * @param name Name of the group (folder of the component in its package: `button`, `date-picker`...)
 * @returns The metadata, or undefined if the group does not exist
 */
export async function loadMetadata(name: string): Promise<ComponentGroup | undefined> {
  const entry = Object.entries(metadataFiles).find(([path]) => path.endsWith(`/${name}.json`));

  return entry ? (JSON.parse(await entry[1]()) as ComponentGroup) : undefined;
}

/**
 * Reads the value of a `@default` JSDoc tag (`'md'`, `false`, `3`...).
 * @param text The tag text
 * @returns The value, or undefined if the text is not a literal
 */
export function parseDefaultValue(text: string | undefined): InputValue | undefined {
  const value = text?.trim();

  if (!value) return undefined;
  if (value === 'true' || value === 'false') return value === 'true';
  if (/^-?\d+(\.\d+)?$/.test(value)) return Number(value);

  const quoted = /^(['"`])(.*)\1$/.exec(value);

  return quoted ? quoted[2] : undefined;
}

/**
 * Initial value of a playground control: the documented default, otherwise the first value its type allows.
 * @param input The input the control drives
 * @returns The initial value
 */
export function initialValue(input: ComponentInput): InputValue {
  const defaultValue = parseDefaultValue(input.defaultValue);

  if (defaultValue !== undefined) return defaultValue;

  switch (input.kind) {
    case 'enum':
      return input.values?.[0] ?? '';
    case 'boolean':
      return false;
    case 'number':
      return 0;
    default:
      return '';
  }
}
