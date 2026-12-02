import { AppPageLayout } from '../components/app-page-layout';
import { SidebarSection } from '../components/app-sidebar';
import { injectBrowseComponents } from '../data/components';

import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs';

/**
 * Browse section: the grid of the components (/browse), and a page per component (src/content/browse). The grid takes
 * the whole width, the component pages have the navigation and the headings on their sides.
 */
@Component({
  imports: [AppPageLayout, RouterOutlet],
  template: `
    <app-page-layout
      [sections]="sections"
      [wide]="isGrid()">
      <router-outlet />
    </app-page-layout>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class BrowsePage {
  private readonly _router = inject(Router);

  protected readonly isGrid = toSignal(
    this._router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map(() => this._isGridUrl(this._router.url))
    ),
    { initialValue: this._isGridUrl(this._router.url) }
  );

  /** One section per package */
  protected readonly sections: SidebarSection[] = this._buildSections();

  private _buildSections(): SidebarSection[] {
    const components = injectBrowseComponents();
    const packages = [...new Set(components.map((component) => component.package))].sort();

    return packages.map((title) => ({
      title,
      links: components
        .filter((component) => component.package === title)
        .map((component) => ({ label: component.name, path: `/browse/${component.slug}` })),
    }));
  }

  private _isGridUrl(url: string): boolean {
    return url.split(/[?#]/)[0].replace(/\/$/, '') === '/browse';
  }
}
