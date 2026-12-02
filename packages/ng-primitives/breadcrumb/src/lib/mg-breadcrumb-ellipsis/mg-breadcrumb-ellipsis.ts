import { MgBreadcrumb } from '../mg-breadcrumb/mg-breadcrumb';

import { breadcrumbEllipsis } from '@mgremy/styles';
import {
  injectBreadcrumbEllipsisState,
  NgpBreadcrumbEllipsis,
  provideBreadcrumbEllipsisState,
} from 'ng-primitives/breadcrumbs';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgBreadcrumbEllipsis]',
  providers: [provideBreadcrumbEllipsisState()],
  host: {
    'data-mg-slot': 'breadcrumb-ellipsis',
    '[class]': 'classes()',
  },
  hostDirectives: [NgpBreadcrumbEllipsis],
  exportAs: 'mgBreadcrumbEllipsis',
})
export class MgBreadcrumbEllipsis {
  private readonly _breadcrumb = inject(MgBreadcrumb);
  readonly state = injectBreadcrumbEllipsisState();

  /** Variant of the breadcrumb: the part follows it */
  readonly variant = this._breadcrumb.variant;

  protected readonly classes = computed(() => breadcrumbEllipsis({ variant: this.variant() }));
}
