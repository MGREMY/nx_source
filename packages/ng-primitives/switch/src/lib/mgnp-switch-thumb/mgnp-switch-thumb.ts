import { MgnpSwitch, MgnpSwitchCva } from '../mgnp-switch/mgnp-switch';

import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import {
  injectSwitchThumbState,
  NgpSwitchThumb,
  provideSwitchThumbState,
} from 'ng-primitives/switch';

import { Directive, inject } from '@angular/core';

export type MgnpSwitchThumbCva = MgnpSwitchCva;

export const [mgnpSwitchThumbVariants, provideMgnpSwitchThumbConfig, injectMgnpSwitchThumbConfig] =
  createMgnpComponent<MgnpSwitchThumbCva>('switch-thumb', { variant: 'default' });

@Directive({
  selector: '[mgnpSwitchThumb]',
  providers: [provideSwitchThumbState()],
  hostDirectives: [
    {
      directive: NgpSwitchThumb,
      inputs: [],
      outputs: [],
    },
  ],
  exportAs: 'mgnpSwitchThumb',
})
export class MgnpSwitchThumb {
  private readonly _switch = inject(MgnpSwitch);

  readonly config = injectMgnpSwitchThumbConfig();
  readonly state = injectSwitchThumbState();

  readonly variant = this._switch.variant;

  constructor() {
    classes(() => mgnpSwitchThumbVariants({ variant: this.variant() }));
  }
}
