import { MgSwitch } from '../mg-switch/mg-switch';

import { switchThumb } from '@mgremy/styles';
import {
  injectSwitchThumbState,
  NgpSwitchThumb,
  provideSwitchThumbState,
} from 'ng-primitives/switch';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgSwitchThumb]',
  providers: [provideSwitchThumbState()],
  host: {
    'data-mg-slot': 'switch-thumb',
    '[class]': 'classes()',
  },
  hostDirectives: [NgpSwitchThumb],
  exportAs: 'mgSwitchThumb',
})
export class MgSwitchThumb {
  private readonly _switch = inject(MgSwitch);

  readonly state = injectSwitchThumbState();

  /** Variant of the switch: the thumb follows it */
  readonly variant = this._switch.variant;

  protected readonly classes = computed(() => switchThumb({ variant: this.variant() }));
}
