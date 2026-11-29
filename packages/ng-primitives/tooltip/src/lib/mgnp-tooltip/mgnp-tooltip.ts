import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';

import { Directive } from '@angular/core';
import { injectTooltipState, NgpTooltip, provideTooltipState } from 'ng-primitives/tooltip';

export type MgnpTooltipCva = Record<never, never>;

export const [mgnpTooltipVariants, provideMgnpTooltipConfig, injectMgnpTooltipConfig] =
  createMgnpComponent<MgnpTooltipCva>('tooltip', {});

@Directive({
  selector: '[mgnpTooltip]',
  providers: [provideTooltipState()],
  hostDirectives: [
    {
      directive: NgpTooltip,
      inputs: [],
      outputs: [],
    },
  ],
  exportAs: 'mgnpTooltip',
})
export class MgnpTooltip {
  readonly state = injectTooltipState();

  constructor() {
    classes(() => mgnpTooltipVariants());
  }
}
