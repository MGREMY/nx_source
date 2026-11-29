import { MgnpMenu, MgnpMenuCva } from '../mgnp-menu/mgnp-menu';

import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import {
  injectMenuItemRadioState,
  NgpMenuItemRadio,
  provideMenuItemRadioState,
} from 'ng-primitives/menu';

import { Directive, inject } from '@angular/core';

export type MgnpMenuItemRadioCva = MgnpMenuCva;

export const [
  mgnpMenuItemRadioVariants,
  provideMgnpMenuItemRadioConfig,
  injectMgnpMenuItemRadioConfig,
] = createMgnpComponent<MgnpMenuItemRadioCva>('menu-item-radio', { variant: 'default' });

@Directive({
  selector: '[mgnpMenuItemRadio]',
  providers: [provideMenuItemRadioState()],
  hostDirectives: [
    {
      directive: NgpMenuItemRadio,
      inputs: [
        'ngpMenuItemRadioValue:mgnpMenuItemRadioValue',
        'ngpMenuItemRadioDisabled:mgnpMenuItemRadioDisabled',
      ],
      outputs: [],
    },
  ],
  exportAs: 'mgnpMenuItemRadio',
})
export class MgnpMenuItemRadio {
  private readonly _menu = inject(MgnpMenu);

  readonly config = injectMgnpMenuItemRadioConfig();
  readonly state = injectMenuItemRadioState();

  readonly variant = this._menu.variant;

  constructor() {
    classes(() => mgnpMenuItemRadioVariants({ variant: this.variant() }));
  }
}
