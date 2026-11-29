import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';

import { booleanAttribute, Directive, input } from '@angular/core';

export type MgnpNavbarCva = {
  variant: 'default';
};

export const [mgnpNavbarVariants, provideMgnpNavbarConfig, injectMgnpNavbarConfig] =
  createMgnpComponent<MgnpNavbarCva>('navbar', { variant: 'default' });

@Directive({
  selector: '[mgnpNavbar], nav[mgnpNavbar]',
  providers: [],
  host: {
    '[attr.data-mgnp-navbar-is-always-open]': 'isAlwaysOpen() === true ? true : null',
  },
  hostDirectives: [],
  exportAs: 'mgnpNavbar',
})
export class MgnpNavbar {
  readonly config = injectMgnpNavbarConfig();

  readonly variant = input<MgnpNavbarCva['variant']>(this.config.variant);
  readonly isAlwaysOpen = input<boolean, unknown>(false, { transform: booleanAttribute });

  constructor() {
    classes(() => mgnpNavbarVariants({ variant: this.variant() }));
  }
}
