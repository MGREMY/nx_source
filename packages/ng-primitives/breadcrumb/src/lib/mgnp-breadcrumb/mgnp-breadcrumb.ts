import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import {
  injectBreadcrumbsState,
  NgpBreadcrumbs,
  provideBreadcrumbsState,
} from 'ng-primitives/breadcrumbs';

import { Directive, input } from '@angular/core';

export type MgnpBreadcrumbCva = {
  variant: 'default' | 'primary' | 'accent' | 'info' | 'success' | 'warning' | 'danger';
};

export const [mgnpBreadcrumbVariants, provideMgnpBreadcrumbVariants, injectMgnpBreadcrumbConfig] =
  createMgnpComponent<MgnpBreadcrumbCva>('breadcrumb', { variant: 'default' });

@Directive({
  selector: '[mgnpBreadcrumb]',
  providers: [provideBreadcrumbsState()],
  hostDirectives: [
    {
      directive: NgpBreadcrumbs,
      inputs: [],
      outputs: [],
    },
  ],
  exportAs: 'mgnpBreadcrumb',
})
export class MgnpBreadcrumb {
  readonly config = injectMgnpBreadcrumbConfig();
  readonly state = injectBreadcrumbsState();

  readonly variant = input<MgnpBreadcrumbCva['variant']>(this.config.variant);

  constructor() {
    classes(() => mgnpBreadcrumbVariants({ variant: this.variant() }));
  }
}
