import { MgBreadcrumb } from '../mg-breadcrumb/mg-breadcrumb';

import { breadcrumbItem } from '@mgremy/styles';
import {
  injectBreadcrumbItemState,
  NgpBreadcrumbItem,
  provideBreadcrumbItemState,
} from 'ng-primitives/breadcrumbs';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgBreadcrumbItem]',
  providers: [provideBreadcrumbItemState()],
  host: {
    'data-mg-slot': 'breadcrumb-item',
    '[class]': 'classes()',
  },
  hostDirectives: [NgpBreadcrumbItem],
  exportAs: 'mgBreadcrumbItem',
})
export class MgBreadcrumbItem {
  private readonly _breadcrumb = inject(MgBreadcrumb);
  readonly state = injectBreadcrumbItemState();

  /** Variant of the breadcrumb: the part follows it */
  readonly variant = this._breadcrumb.variant;

  protected readonly classes = computed(() => breadcrumbItem({ variant: this.variant() }));
}
