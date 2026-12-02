import { MgBreadcrumb } from '../mg-breadcrumb/mg-breadcrumb';

import { breadcrumbSeparator } from '@mgremy/styles';
import {
  injectBreadcrumbSeparatorState,
  NgpBreadcrumbSeparator,
  provideBreadcrumbSeparatorState,
} from 'ng-primitives/breadcrumbs';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgBreadcrumbSeparator]',
  providers: [provideBreadcrumbSeparatorState()],
  host: {
    'data-mg-slot': 'breadcrumb-separator',
    '[class]': 'classes()',
  },
  hostDirectives: [NgpBreadcrumbSeparator],
  exportAs: 'mgBreadcrumbSeparator',
})
export class MgBreadcrumbSeparator {
  private readonly _breadcrumb = inject(MgBreadcrumb);
  readonly state = injectBreadcrumbSeparatorState();

  /** Variant of the breadcrumb: the part follows it */
  readonly variant = this._breadcrumb.variant;

  protected readonly classes = computed(() => breadcrumbSeparator({ variant: this.variant() }));
}
