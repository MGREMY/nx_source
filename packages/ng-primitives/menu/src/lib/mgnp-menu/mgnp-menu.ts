import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import { injectMenuState, NgpMenu, provideMenuState } from 'ng-primitives/menu';

import { Directive, input } from '@angular/core';

export type MgnpMenuCva = {
  variant: 'default';
};

export const [mgnpMenuVariants, provideMgnpMenuConfig, injectMgnpMenuConfig] =
  createMgnpComponent<MgnpMenuCva>('menu', { variant: 'default' });

@Directive({
  selector: '[mgnpMenu]',
  providers: [provideMenuState()],
  hostDirectives: [
    {
      directive: NgpMenu,
      inputs: ['ngpMenuWrap:mgnpMenuWrap'],
      outputs: [],
    },
  ],
  exportAs: 'mgnpMenu',
})
export class MgnpMenu {
  readonly config = injectMgnpMenuConfig();
  readonly state = injectMenuState();

  readonly variant = input<MgnpMenuCva['variant']>(this.config.variant);

  constructor() {
    classes(() => mgnpMenuVariants({ variant: this.variant() }));
  }
}
