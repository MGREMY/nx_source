import { MgSwitch, MgSwitchConfig, MgSwitchThumb } from '@mgremy/ng-primitives/switch';

import { Component } from '@angular/core';

@Component({
  imports: [MgSwitch, MgSwitchThumb],
  template: `
    <div class="flex flex-col gap-2 w-full items-center justify-center">
      @for (variant of _variants; track $index) {
        <span>{{ variant }}</span>
        <button mgSwitch [variant]="variant">
          <span mgSwitchThumb></span>
        </button>
      }
    </div>
  `,
})
export default class Switch {
  readonly _variants = [
    'default',
    'primary',
    'accent',
    'info',
    'success',
    'warning',
    'danger',
  ] as MgSwitchConfig['variant'][];
}
