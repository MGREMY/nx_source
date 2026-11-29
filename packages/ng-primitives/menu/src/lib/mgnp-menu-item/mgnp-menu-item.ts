import { MgnpMenu, MgnpMenuCva } from '../mgnp-menu/mgnp-menu';

import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import { injectMenuItemState, NgpMenuItem, provideMenuItemState } from 'ng-primitives/menu';

import { Directive, inject } from '@angular/core';

export type MgnpMenuItemCva = MgnpMenuCva;

export const [mgnpMenuItemVariants, provideMgnpMenuItemConfig, injectMgnpMenuItemConfig] =
  createMgnpComponent<MgnpMenuItemCva>('menu-item', { variant: 'default' });

@Directive({
  selector: '[mgnpMenuItem]',
  providers: [provideMenuItemState()],
  hostDirectives: [
    {
      directive: NgpMenuItem,
      inputs: [
        'ngpMenuItemDisabled:mgnpMenuItemDisabled',
        'ngpMenuItemCloseOnSelect:mgnpMenuItemCloseOnSelect',
      ],
      outputs: [],
    },
  ],
  exportAs: 'mgnpMenuItem',
})
export class MgnpMenuItem {
  private readonly _menu = inject(MgnpMenu);

  readonly config = injectMgnpMenuItemConfig();
  readonly state = injectMenuItemState();

  readonly variant = this._menu.variant;

  constructor() {
    classes(() => mgnpMenuItemVariants({ variant: this.variant() }));
  }
}
