import { MgMenu } from '../mg-menu/mg-menu';

import { menuItemRadio } from '@mgremy/styles';
import {
  injectMenuItemRadioState,
  NgpMenuItemRadio,
  provideMenuItemRadioState,
} from 'ng-primitives/menu';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgMenuItemRadio]',
  providers: [provideMenuItemRadioState()],
  host: {
    'data-mg-slot': 'menu-item-radio',
    '[class]': 'classes()',
  },
  hostDirectives: [
    {
      directive: NgpMenuItemRadio,
      inputs: [
        'ngpMenuItemRadioValue:mgMenuItemRadioValue',
        'ngpMenuItemRadioDisabled:mgMenuItemRadioDisabled',
      ],
    },
  ],
  exportAs: 'mgMenuItemRadio',
})
export class MgMenuItemRadio {
  private readonly _menu = inject(MgMenu);
  readonly state = injectMenuItemRadioState();

  /** Variant of the menu: the part follows it */
  readonly variant = this._menu.variant;

  protected readonly classes = computed(() => menuItemRadio({ variant: this.variant() }));
}
