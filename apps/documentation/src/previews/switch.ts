import { MgnpSwitch, MgnpSwitchCva, MgnpSwitchThumb } from '@mgremy/ng-primitives/switch';

import { Component } from '@angular/core';

@Component({
  imports: [MgnpSwitch, MgnpSwitchThumb],
  template: `
    <div class="flex flex-col gap-2 w-full items-center justify-center">
      @for (variant of _variants; track $index) {
        <span>{{ variant }}</span>
        <button mgnpSwitch [variant]="variant">
          <span mgnpSwitchThumb></span>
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
  ] as MgnpSwitchCva['variant'][];
}
