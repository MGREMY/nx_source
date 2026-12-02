import { MgMenu } from '../mg-menu/mg-menu';

import { menuItemIndicator } from '@mgremy/styles';
import { NgpMenuItemIndicator } from 'ng-primitives/menu';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgMenuItemIndicator]',
  host: {
    'data-mg-slot': 'menu-item-indicator',
    '[class]': 'classes()',
  },
  hostDirectives: [NgpMenuItemIndicator],
  exportAs: 'mgMenuItemIndicator',
})
export class MgMenuItemIndicator {
  private readonly _menu = inject(MgMenu);

  /** Variant of the menu: the part follows it */
  readonly variant = this._menu.variant;

  protected readonly classes = computed(() => menuItemIndicator({ variant: this.variant() }));
}
