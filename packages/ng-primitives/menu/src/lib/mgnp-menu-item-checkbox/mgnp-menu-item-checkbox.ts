import { MgnpMenu, MgnpMenuCva } from '../mgnp-menu/mgnp-menu';
import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';

import { Directive, inject } from '@angular/core';
import {
  injectMenuItemCheckboxState,
  NgpMenuItemCheckbox,
  provideMenuItemCheckboxState,
} from 'ng-primitives/menu';

export type MgnpMenuItemCheckboxCva = MgnpMenuCva;

export const [
  mgnpMenuItemCheckboxVariants,
  provideMgnpMenuItemCheckboxConfig,
  injectMgnpMenuItemCheckboxConfig,
] = createMgnpComponent<MgnpMenuItemCheckboxCva>('menu-item-checkbox', { variant: 'default' });

@Directive({
  selector: '[mgnpMenuItemCheckbox]',
  providers: [provideMenuItemCheckboxState()],
  hostDirectives: [
    {
      directive: NgpMenuItemCheckbox,
      inputs: [
        'ngpMenuItemCheckboxChecked:mgnpMenuItemCheckboxchecked',
        'ngpMenuItemCheckboxDisabled:mgnpMenuItemCheckboxDisabled',
      ],
      outputs: ['ngpMenuItemCheckboxCheckedChange:mgnpMenuItemCheckboxCheckedChange'],
    },
  ],
  exportAs: 'mgnpMenuItemCheckbox',
})
export class MgnpMenuItemCheckbox {
  private readonly _menu = inject(MgnpMenu);

  readonly config = injectMgnpMenuItemCheckboxConfig();
  readonly state = injectMenuItemCheckboxState();

  readonly variant = this._menu.variant;

  constructor() {
    classes(() => mgnpMenuItemCheckboxVariants({ variant: this.variant() }));
  }
}
