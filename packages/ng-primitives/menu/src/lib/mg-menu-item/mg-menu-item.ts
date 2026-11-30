import { MgMenu } from '../mg-menu/mg-menu';

import { menuItem } from '@mgremy/styles';
import { injectMenuItemState, NgpMenuItem, provideMenuItemState } from 'ng-primitives/menu';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgMenuItem]',
  providers: [provideMenuItemState()],
  host: {
    'data-mg-slot': 'menu-item',
    '[class]': 'classes()',
  },
  hostDirectives: [
    {
      directive: NgpMenuItem,
      inputs: [
        'ngpMenuItemDisabled:mgMenuItemDisabled',
        'ngpMenuItemCloseOnSelect:mgMenuItemCloseOnSelect',
      ],
    },
  ],
  exportAs: 'mgMenuItem',
})
export class MgMenuItem {
  private readonly _menu = inject(MgMenu);
  readonly state = injectMenuItemState();

  /** Variant of the menu: the part follows it */
  readonly variant = this._menu.variant;

  protected readonly classes = computed(() => menuItem({ variant: this.variant() }));
}
