import { MgButton } from '@mgremy/ng-primitives/button';
import { MgPopover, MgPopoverConfig, MgPopoverTrigger } from '@mgremy/ng-primitives/popover';

import { Component } from '@angular/core';

@Component({
  imports: [MgPopover, MgPopoverTrigger, MgButton],
  template: `
    <div class="flex flex-col gap-2 w-full items-center justify-center">
      @for (variant of _variants; track $index) {
        <span>{{ variant }}</span>
        <button mgButton [aria-label]="'Open ' + variant + ' popover'" [variant]="variant" [mgPopoverTrigger]="popover">
          Open popover
        </button>

        <ng-template #popover>
          <div mgPopover [variant]="variant">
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
  ] as MgPopoverConfig['variant'][];
}
