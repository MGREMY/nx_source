import { MgButton } from '@mgremy/ng-primitives/button';
import { MgPopover, MgPopoverConfig, MgPopoverTrigger } from '@mgremy/ng-primitives/popover';

import { Component, input } from '@angular/core';

/** Directive whose inputs the playground controls drive */
export const directive = 'MgPopover';

@Component({
  imports: [MgPopover, MgPopoverTrigger, MgButton],
  template: `
    <button mgButton [mgPopoverTrigger]="popover">Open popover</button>

    <ng-template #popover>
      <div mgPopover [variant]="variant()">
        <span>Popover content</span>
      </div>
    </ng-template>
  `,
})
export default class Popover {
  readonly variant = input<MgPopoverConfig['variant']>('default');
}
