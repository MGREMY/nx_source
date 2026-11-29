import { MgnpButton } from '@mgremy/ng-primitives/button';
import { MgnpMenu, MgnpMenuItem, MgnpMenuTrigger } from '@mgremy/ng-primitives/menu';

import { Component } from '@angular/core';

@Component({
  imports: [MgnpMenu, MgnpMenuItem, MgnpMenuTrigger, MgnpButton],
  template: `
    <div class="flex flex-col gap-2 w-full items-center justify-center">
      <button mgnpButton [mgnpMenuTrigger]="menu">Open menu</button>

      <ng-template #menu>
        <div mgnpMenu>
          <button mgnpMenuItem>Item 1</button>
          <button mgnpMenuItem>Item 2</button>
          <button mgnpMenuItem>Item 3</button>
        </div>
      </ng-template>
    </div>
  `,
})
export default class Menu {}
