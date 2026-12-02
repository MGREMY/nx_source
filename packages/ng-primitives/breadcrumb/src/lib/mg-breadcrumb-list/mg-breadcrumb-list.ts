import { MgBreadcrumb } from '../mg-breadcrumb/mg-breadcrumb';

import { breadcrumbList } from '@mgremy/styles';
import {
  injectBreadcrumbListState,
  NgpBreadcrumbList,
  provideBreadcrumbListState,
} from 'ng-primitives/breadcrumbs';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgBreadcrumbList]',
  providers: [provideBreadcrumbListState()],
  host: {
    'data-mg-slot': 'breadcrumb-list',
    '[class]': 'classes()',
  },
  hostDirectives: [NgpBreadcrumbList],
  exportAs: 'mgBreadcrumbList',
})
export class MgBreadcrumbList {
  private readonly _breadcrumb = inject(MgBreadcrumb);
  readonly state = injectBreadcrumbListState();

  /** Variant of the breadcrumb: the part follows it */
  readonly variant = this._breadcrumb.variant;

  protected readonly classes = computed(() => breadcrumbList({ variant: this.variant() }));
}
