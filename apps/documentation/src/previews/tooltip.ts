import { MgButton } from '@mgremy/ng-primitives/button';
import { MgnpTooltip, MgnpTooltipTrigger } from '@mgremy/ng-primitives/tooltip';

import { Component } from '@angular/core';

@Component({
  imports: [MgButton, MgnpTooltip, MgnpTooltipTrigger],
  template: `
    <button mgButton [mgnpTooltipTrigger]="tooltip">Hover me</button>

    <ng-template #tooltip>
      <div mgnpTooltip>Tooltip content</div>
    </ng-template>
  `,
})
export default class Tooltip {}
