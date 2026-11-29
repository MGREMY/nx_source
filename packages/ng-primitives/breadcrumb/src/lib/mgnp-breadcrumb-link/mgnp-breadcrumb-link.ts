import { MgnpBreadcrumb, MgnpBreadcrumbCva } from '../mgnp-breadcrumb/mgnp-breadcrumb';

import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import {
  injectBreadcrumbLinkState,
  NgpBreadcrumbLink,
  provideBreadcrumbLinkState,
} from 'ng-primitives/breadcrumbs';

import { Directive, inject } from '@angular/core';

export type MgnpBreadcrumbLinkCva = MgnpBreadcrumbCva;

export const [
  mgnpBreadcrumbLinkVariants,
  provideMgnpBreadcrumbLinkVariants,
  injectMgnpBreadcrumbLinkConfig,
] = createMgnpComponent<MgnpBreadcrumbLinkCva>('breadcrumb-link', { variant: 'default' });

@Directive({
  selector: '[mgnpBreadcrumbLink]',
  providers: [provideBreadcrumbLinkState()],
  hostDirectives: [
    {
      directive: NgpBreadcrumbLink,
      inputs: [],
      outputs: [],
    },
  ],
  exportAs: 'mgnpBreadcrumbLink',
})
export class MgnpBreadcrumbLink {
  private readonly _breadcrumb = inject(MgnpBreadcrumb);

  readonly config = injectMgnpBreadcrumbLinkConfig();
  readonly state = injectBreadcrumbLinkState();

  readonly variant = this._breadcrumb.variant;

  constructor() {
    classes(() => mgnpBreadcrumbLinkVariants({ variant: this.variant() }));
  }
}
