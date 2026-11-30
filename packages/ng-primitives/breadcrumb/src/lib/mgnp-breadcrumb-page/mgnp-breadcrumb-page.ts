import { MgnpBreadcrumb, MgnpBreadcrumbCva } from '../mgnp-breadcrumb/mgnp-breadcrumb';

import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import {
  injectBreadcrumbPageState,
  NgpBreadcrumbPage,
  provideBreadcrumbPageState,
} from 'ng-primitives/breadcrumbs';

import { Directive, inject } from '@angular/core';

export type MgnpBreadcrumbPageCva = MgnpBreadcrumbCva;

export const [
  mgnpBreadcrumbPageVariants,
  provideMgnpBreadcrumbPageVariants,
  injectMgnpBreadcrumbPageConfig,
] = createMgnpComponent<MgnpBreadcrumbPageCva>('breadcrumb-page', { variant: 'default' });

@Directive({
  selector: '[mgnpBreadcrumbPage]',
  providers: [provideBreadcrumbPageState()],
  hostDirectives: [
    {
      directive: NgpBreadcrumbPage,
      inputs: [],
      outputs: [],
    },
  ],
  exportAs: 'mgnpBreadcrumbPage',
})
export class MgnpBreadcrumbPage {
  private readonly _breadcrumb = inject(MgnpBreadcrumb);

  readonly config = injectMgnpBreadcrumbPageConfig();
  readonly state = injectBreadcrumbPageState();

  readonly variant = this._breadcrumb.variant;

  constructor() {
    classes(() => mgnpBreadcrumbPageVariants({ variant: this.variant() }));
  }
}
