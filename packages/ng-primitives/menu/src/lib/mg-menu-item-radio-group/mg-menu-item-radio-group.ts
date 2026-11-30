import { MgMenu } from '../mg-menu/mg-menu';

import { menuItemRadioGroup } from '@mgremy/styles';
import {
  injectMenuItemRadioGroupState,
  NgpMenuItemRadioGroup,
  provideMenuItemRadioGroupState,
} from 'ng-primitives/menu';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgMenuItemRadioGroup]',
  providers: [provideMenuItemRadioGroupState()],
  host: {
    'data-mg-slot': 'menu-item-radio-group',
    '[class]': 'classes()',
  },
  hostDirectives: [
    {
      directive: NgpMenuItemRadioGroup,
      inputs: ['ngpMenuItemRadioGroupValue:mgMenuItemRadioGroupValue'],
      outputs: ['ngpMenuItemRadioGroupValueChange:mgMenuItemRadioGroupValueChange'],
    },
  ],
  exportAs: 'mgMenuItemRadioGroup',
})
export class MgMenuItemRadioGroup {
  private readonly _menu = inject(MgMenu);
  readonly state = injectMenuItemRadioGroupState();

  /** Variant of the menu: the part follows it */
  readonly variant = this._menu.variant;

  protected readonly classes = computed(() => menuItemRadioGroup({ variant: this.variant() }));
}
