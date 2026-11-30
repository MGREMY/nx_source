import { MgnpBreadcrumb, MgnpBreadcrumbCva } from '../mgnp-breadcrumb/mgnp-breadcrumb';

import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import {
  injectBreadcrumbListState,
  NgpBreadcrumbList,
  provideBreadcrumbListState,
} from 'ng-primitives/breadcrumbs';

import { Directive, inject } from '@angular/core';

export type MgnpBreadcrumbListCva = MgnpBreadcrumbCva;

export const [
  mgnpBreadcrumbListVariants,
  provideMgnpBreadcrumbListVariants,
  injectMgnpBreadcrumbListConfig,
] = createMgnpComponent<MgnpBreadcrumbListCva>('breadcrumb-list', { variant: 'default' });

@Directive({
  selector: '[mgnpBreadcrumbList]',
  providers: [provideBreadcrumbListState()],
  hostDirectives: [
    {
      directive: NgpBreadcrumbList,
      inputs: [],
      outputs: [],
    },
  ],
  exportAs: 'mgnpBreadcrumbList',
})
export class MgnpBreadcrumbList {
  private readonly _breadcrumb = inject(MgnpBreadcrumb);

  readonly config = injectMgnpBreadcrumbListConfig();
  readonly state = injectBreadcrumbListState();

  readonly variant = this._breadcrumb.variant;

  constructor() {
    classes(() => mgnpBreadcrumbListVariants({ variant: this.variant() }));
  }
}
