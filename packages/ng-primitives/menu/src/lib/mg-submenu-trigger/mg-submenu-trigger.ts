import { MgnpMenu, MgnpMenuCva } from '../mgnp-menu/mgnp-menu';

import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import {
  injectSubmenuTriggerState,
  NgpSubmenuTrigger,
  provideSubmenuTriggerState,
} from 'ng-primitives/menu';

import { Directive, inject } from '@angular/core';

export type MgnpSubmenuTriggerCva = MgnpMenuCva;

export const [
  mgnpSubmenuTriggerVariants,
  provideMgnpSubmenuTriggerConfig,
  injectMgnpSubmenuTriggerConfig,
] = createMgnpComponent<MgnpSubmenuTriggerCva>('submenu-trigger', { variant: 'default' });

@Directive({
  selector: '[mgnpSubmenuTrigger]',
  providers: [provideSubmenuTriggerState()],
  hostDirectives: [
    {
      directive: NgpSubmenuTrigger,
      inputs: [
        'ngpSubmenuTrigger:mgnpSubmenuTrigger',
        'ngpSubmenuTriggerDisabled:mgnpSubmenuTriggerDisabled',
        'ngpSubmenuTriggerPlacement:mgnpSubmenuTriggerPlacement',
        'ngpSubmenuTriggerOffset:mgnpSubmenuTriggerOffset',
        'ngpSubmenuTriggerFlip:mgnpSubmenuTriggerFlip',
      ],
      outputs: [],
    },
  ],
  exportAs: 'mgnpSubmenuTrigger',
})
export class MgnpSubmenuTrigger {
  private readonly _menu = inject(MgnpMenu);

  readonly config = injectMgnpSubmenuTriggerConfig();
  readonly state = injectSubmenuTriggerState();

  readonly variant = this._menu.variant;

  constructor() {
    classes(() => mgnpSubmenuTriggerVariants({ variant: this.variant() }));
  }
}
