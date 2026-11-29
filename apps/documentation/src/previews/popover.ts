import { MgnpButton } from '@mgremy/ng-primitives/button';
import { MgnpPopover, MgnpPopoverCva, MgnpPopoverTrigger } from '@mgremy/ng-primitives/popover';

import { Component } from '@angular/core';

@Component({
  imports: [MgnpPopover, MgnpPopoverTrigger, MgnpButton],
  template: `
    <div class="flex flex-col gap-2 w-full items-center justify-center">
      @for (variant of _variants; track $index) {
        <span>{{ variant }}</span>
        <button
          mgnpButton
          [aria-label]="'Open ' + variant + ' popover'"
          [variant]="variant"
          [mgnpPopoverTrigger]="popover">
          Open popover
        </button>

        <ng-template #popover>
          <div mgnpPopover [variant]="variant">
            <span>Popover content</span>
          </div>
        </ng-template>
      }
    </div>
  `,
})
export default class Popover {
  readonly _variants = [
    'default',
    'primary',
    'accent',
    'info',
    'success',
    'warning',
    'danger',
  ] as MgnpPopoverCva['variant'][];
}
