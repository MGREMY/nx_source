import { MgButton } from '@mgremy/ng-primitives/button';
import { MgTooltip, MgTooltipArrow, MgTooltipTrigger } from '@mgremy/ng-primitives/tooltip';

import { Component } from '@angular/core';

@Component({
  imports: [MgButton, MgTooltip, MgTooltipArrow, MgTooltipTrigger],
  template: `
    <button mgButton [mgTooltipTrigger]="tooltip">Hover me</button>

    <ng-template #tooltip>
      <div mgTooltip>
        Tooltip content
        <div mgTooltipArrow></div>
      </div>
    </ng-template>
  `,
})
export default class WithArrowExample {}
