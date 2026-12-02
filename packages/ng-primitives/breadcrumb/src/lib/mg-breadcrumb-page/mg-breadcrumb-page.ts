import { MgBreadcrumb } from '../mg-breadcrumb/mg-breadcrumb';

import { breadcrumbPage } from '@mgremy/styles';
import {
  injectBreadcrumbPageState,
  NgpBreadcrumbPage,
  provideBreadcrumbPageState,
} from 'ng-primitives/breadcrumbs';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgBreadcrumbPage]',
  providers: [provideBreadcrumbPageState()],
  host: {
    'data-mg-slot': 'breadcrumb-page',
    '[class]': 'classes()',
  },
  hostDirectives: [NgpBreadcrumbPage],
  exportAs: 'mgBreadcrumbPage',
})
export class MgBreadcrumbPage {
  private readonly _breadcrumb = inject(MgBreadcrumb);
  readonly state = injectBreadcrumbPageState();

  /** Variant of the breadcrumb: the part follows it */
  readonly variant = this._breadcrumb.variant;

  protected readonly classes = computed(() => breadcrumbPage({ variant: this.variant() }));
}
