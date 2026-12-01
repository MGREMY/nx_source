import { injectContentFiles } from '@analogjs/content';

interface ComponentAttributes {
  name: string;
  package: string;
}

/** A component page of the browse section (src/content/browse) */
export interface BrowseComponent {
  /** File name, also the name of its playground and metadata: `button`, `date-picker`... */
  slug: string;
  name: string;
  package: string;
}

/**
 * Lists the components of the browse section, sorted by name. Must be called in an injection context.
 * @returns The components
 */
export function injectBrowseComponents(): BrowseComponent[] {
  return injectContentFiles<ComponentAttributes>((file) =>
    file.filename.includes('/content/browse/')
  )
    .map((file) => ({
      slug: file.filename.split('/').pop()?.replace(/\.md$/, '') ?? '',
      name: file.attributes.name,
      package: file.attributes.package,
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
}
