import { MgMenu } from '../mg-menu/mg-menu';

import { menuItemCheckbox } from '@mgremy/styles';
import {
  injectMenuItemCheckboxState,
  NgpMenuItemCheckbox,
  provideMenuItemCheckboxState,
} from 'ng-primitives/menu';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgMenuItemCheckbox]',
  providers: [provideMenuItemCheckboxState()],
  host: {
    'data-mg-slot': 'menu-item-checkbox',
    '[class]': 'classes()',
  },
  hostDirectives: [
    {
      directive: NgpMenuItemCheckbox,
      inputs: [
        'ngpMenuItemCheckboxChecked:mgMenuItemCheckboxchecked',
        'ngpMenuItemCheckboxDisabled:mgMenuItemCheckboxDisabled',
      ],
      outputs: ['ngpMenuItemCheckboxCheckedChange:mgMenuItemCheckboxCheckedChange'],
    },
  ],
  exportAs: 'mgMenuItemCheckbox',
})
export class MgMenuItemCheckbox {
  private readonly _menu = inject(MgMenu);
  readonly state = injectMenuItemCheckboxState();

  /** Variant of the menu: the part follows it */
  readonly variant = this._menu.variant;

  protected readonly classes = computed(() => menuItemCheckbox({ variant: this.variant() }));
}
