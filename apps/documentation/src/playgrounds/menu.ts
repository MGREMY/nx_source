import { MgButton } from '@mgremy/ng-primitives/button';
import { MgMenu, MgMenuConfig, MgMenuItem, MgMenuTrigger } from '@mgremy/ng-primitives/menu';

import { Component, input } from '@angular/core';

/** Directive whose inputs the playground controls drive */
export const directive = 'MgMenu';

@Component({
  imports: [MgMenu, MgMenuItem, MgMenuTrigger, MgButton],
  template: `
    <div class="flex flex-col gap-2 w-full items-center justify-center">
      <button mgButton [mgMenuTrigger]="menu">Open menu</button>

      <ng-template #menu>
        <div mgMenu [variant]="variant()">
          <button mgMenuItem>Item 1</button>
          <button mgMenuItem>Item 2</button>
          <button mgMenuItem>Item 3</button>
        </div>
      </ng-template>
    </div>
  `,
})
export default class Menu {
  readonly variant = input<MgMenuConfig['variant']>('default');
}
