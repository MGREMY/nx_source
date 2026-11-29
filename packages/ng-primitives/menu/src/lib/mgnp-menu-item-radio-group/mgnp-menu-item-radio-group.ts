import { MgnpMenu, MgnpMenuCva } from '../mgnp-menu/mgnp-menu';

import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import {
  injectMenuItemRadioGroupState,
  NgpMenuItemRadioGroup,
  provideMenuItemRadioGroupState,
} from 'ng-primitives/menu';

import { Directive, inject } from '@angular/core';

export type MgnpMenuItemRadioGroupCva = MgnpMenuCva;

export const [
  mgnpMenuItemRadioGroupVariants,
  provideMgnpMenuItemRadioGroupConfig,
  injectMgnpMenuItemRadioGroupConfig,
] = createMgnpComponent<MgnpMenuItemRadioGroupCva>('menu-item-radio-group', { variant: 'default' });

@Directive({
  selector: '[mgnpMenuItemRadioGroup]',
  providers: [provideMenuItemRadioGroupState()],
  hostDirectives: [
    {
      directive: NgpMenuItemRadioGroup,
      inputs: ['ngpMenuItemRadioGroupValue:mgnpMenuItemRadioGroupValue'],
      outputs: ['ngpMenuItemRadioGroupValueChange:mgnpMenuItemRadioGroupValueChange'],
    },
  ],
  exportAs: 'mgnpMenuItemRadioGroup',
})
export class MgnpMenuItemRadioGroup {
  private readonly _menu = inject(MgnpMenu);

  readonly config = injectMgnpMenuItemRadioGroupConfig();
  readonly state = injectMenuItemRadioGroupState();

  readonly variant = this._menu.variant;

  constructor() {
    classes(() => mgnpMenuItemRadioGroupVariants({ variant: this.variant() }));
  }
}
