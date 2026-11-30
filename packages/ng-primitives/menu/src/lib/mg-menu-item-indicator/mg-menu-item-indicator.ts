import { MgnpMenu, MgnpMenuCva } from '../mgnp-menu/mgnp-menu';

import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import { NgpMenuItemIndicator } from 'ng-primitives/menu';

import { Directive, inject } from '@angular/core';

export type MgnpMenuItemIndicatorCva = MgnpMenuCva;

export const [
  mgnpMenuItemIndicatorVariants,
  provideMgnpMenuItemIndicatorConfig,
  injectMgnpMenuItemIndicatorConfig,
] = createMgnpComponent<MgnpMenuItemIndicatorCva>('menu-item-indicator', { variant: 'default' });

@Directive({
  selector: '[mgnpMenuItemIndicator]',
  hostDirectives: [
    {
      directive: NgpMenuItemIndicator,
      inputs: [],
      outputs: [],
    },
  ],
  exportAs: 'mgnpMenuItemIndicator',
})
export class MgnpMenuItemIndicator {
  private readonly _menu = inject(MgnpMenu);

  readonly config = injectMgnpMenuItemIndicatorConfig();

  readonly variant = this._menu.variant;

  constructor() {
    classes(() => mgnpMenuItemIndicatorVariants({ variant: this.variant() }));
  }
}
