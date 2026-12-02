import { MgMenu } from '../mg-menu/mg-menu';

import { submenuTrigger } from '@mgremy/styles';
import {
  injectSubmenuTriggerState,
  NgpSubmenuTrigger,
  provideSubmenuTriggerState,
} from 'ng-primitives/menu';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgSubmenuTrigger]',
  providers: [provideSubmenuTriggerState()],
  host: {
    'data-mg-slot': 'submenu-trigger',
    '[class]': 'classes()',
  },
  hostDirectives: [
    {
      directive: NgpSubmenuTrigger,
      inputs: [
        'ngpSubmenuTrigger:mgSubmenuTrigger',
        'ngpSubmenuTriggerDisabled:mgSubmenuTriggerDisabled',
        'ngpSubmenuTriggerPlacement:mgSubmenuTriggerPlacement',
        'ngpSubmenuTriggerOffset:mgSubmenuTriggerOffset',
        'ngpSubmenuTriggerFlip:mgSubmenuTriggerFlip',
      ],
    },
  ],
  exportAs: 'mgSubmenuTrigger',
})
export class MgSubmenuTrigger {
  private readonly _menu = inject(MgMenu);
  readonly state = injectSubmenuTriggerState();

  /** Variant of the menu: the part follows it */
  readonly variant = this._menu.variant;

  protected readonly classes = computed(() => submenuTrigger({ variant: this.variant() }));
}
