import { MgButton } from '@mgremy/ng-primitives/button';
import { MgMenu, MgMenuItem, MgMenuTrigger } from '@mgremy/ng-primitives/menu';

import { Component } from '@angular/core';

@Component({
  imports: [MgMenu, MgMenuItem, MgMenuTrigger, MgButton],
  template: `
    <div class="flex flex-col gap-2 w-full items-center justify-center">
      <button mgButton [mgMenuTrigger]="menu">Open menu</button>

      <ng-template #menu>
        <div mgMenu>
          <button mgMenuItem>Item 1</button>
          <button mgMenuItem>Item 2</button>
          <button mgMenuItem>Item 3</button>
        </div>
      </ng-template>
    </div>
  `,
})
export default class Menu {}
