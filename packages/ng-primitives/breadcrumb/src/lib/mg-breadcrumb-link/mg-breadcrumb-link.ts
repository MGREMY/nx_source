import { MgBreadcrumb } from '../mg-breadcrumb/mg-breadcrumb';

import { breadcrumbLink } from '@mgremy/styles';
import {
  injectBreadcrumbLinkState,
  NgpBreadcrumbLink,
  provideBreadcrumbLinkState,
} from 'ng-primitives/breadcrumbs';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgBreadcrumbLink]',
  providers: [provideBreadcrumbLinkState()],
  host: {
    'data-mg-slot': 'breadcrumb-link',
    '[class]': 'classes()',
  },
  hostDirectives: [NgpBreadcrumbLink],
  exportAs: 'mgBreadcrumbLink',
})
export class MgBreadcrumbLink {
  private readonly _breadcrumb = inject(MgBreadcrumb);
  readonly state = injectBreadcrumbLinkState();

  /** Variant of the breadcrumb: the part follows it */
  readonly variant = this._breadcrumb.variant;

  protected readonly classes = computed(() => breadcrumbLink({ variant: this.variant() }));
}
