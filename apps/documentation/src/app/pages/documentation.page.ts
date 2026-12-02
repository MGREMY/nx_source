import { AppPageLayout } from '../components/app-page-layout';
import { SidebarSection } from '../components/app-sidebar';

import { injectContentFiles } from '@analogjs/content';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

interface ContentAttributes {
  name?: string;
  order?: number;
  attrOnly?: boolean;
}

const titleCase = (value: string): string =>
  value
    .split('-')
    .map((word) => `${word.at(0)?.toUpperCase()}${word.slice(1)}`)
    .join(' ');

/** Documentation of the libraries: installation, configuration, APIs (src/content/documentation) */
@Component({
  imports: [AppPageLayout, RouterOutlet],
  template: `
    <app-page-layout [sections]="sections">
      <router-outlet />
    </app-page-layout>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class DocumentationPage {
  private readonly _contents = injectContentFiles<ContentAttributes>((file) =>
    file.filename.includes('/content/documentation/')
  );

  /** One section per folder (core, core/services...), its pages as links, the index first */
  protected readonly sections = this._buildSections();

  private _buildSections(): SidebarSection[] {
    const sections = new Map<string, (SidebarSection['links'][number] & { order: number })[]>();

    for (const content of this._contents) {
      if (content.attributes.attrOnly) continue;

      const path = content.filename.split('/content/documentation/')[1].replace(/\.md$/, '');
      const segments = path.split('/');
      const file = segments.pop() ?? '';
      const folder = segments.join('/');
      const isIndex = file === 'index';

      sections.set(folder, [
        ...(sections.get(folder) ?? []),
        {
          label: isIndex ? 'Overview' : (content.attributes.name ?? titleCase(file)),
          path: `/documentation/${isIndex ? folder : path}`,
          order: isIndex ? -Infinity : (content.attributes.order ?? Infinity),
        },
      ]);
    }

    return [...sections.entries()]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([folder, links]) => ({
        title: folder.split('/').join(' / ') || 'general',
        links: links
          .sort((a, b) =>
            a.order === b.order ? a.label.localeCompare(b.label) : a.order - b.order
          )
          .map(({ label, path }) => ({ label, path })),
      }));
  }
}
