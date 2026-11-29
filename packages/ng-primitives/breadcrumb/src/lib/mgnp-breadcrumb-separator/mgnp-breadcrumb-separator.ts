import { MgnpBreadcrumb, MgnpBreadcrumbCva } from '../mgnp-breadcrumb/mgnp-breadcrumb';

import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import {
  injectBreadcrumbSeparatorState,
  NgpBreadcrumbSeparator,
  provideBreadcrumbSeparatorState,
} from 'ng-primitives/breadcrumbs';

import { Directive, inject } from '@angular/core';

export type MgnpBreadcrumbSeparatorCva = MgnpBreadcrumbCva;

export const [
  mgnpBreadcrumbSeparatorVariants,
  provideMgnpBreadcrumbSeparatorVariants,
  injectMgnpBreadcrumbSeparatorConfig,
] = createMgnpComponent<MgnpBreadcrumbSeparatorCva>('breadcrumb-separator', { variant: 'default' });

@Directive({
  selector: '[mgnpBreadcrumbSeparator]',
  providers: [provideBreadcrumbSeparatorState()],
  hostDirectives: [
    {
      directive: NgpBreadcrumbSeparator,
      inputs: [],
      outputs: [],
    },
  ],
  exportAs: 'mgnpBreadcrumbSeparator',
})
export class MgnpBreadcrumbSeparator {
  private readonly _breadcrumb = inject(MgnpBreadcrumb);

  readonly config = injectMgnpBreadcrumbSeparatorConfig();
  readonly state = injectBreadcrumbSeparatorState();

  readonly variant = this._breadcrumb.variant;

  constructor() {
    classes(() => mgnpBreadcrumbSeparatorVariants({ variant: this.variant() }));
  }
}
