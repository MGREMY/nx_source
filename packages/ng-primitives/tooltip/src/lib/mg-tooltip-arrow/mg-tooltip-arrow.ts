import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import {
  injectTooltipArrowState,
  NgpTooltipArrow,
  provideTooltipArrowState,
} from 'ng-primitives/tooltip';

import { Directive } from '@angular/core';

export type MgnpTooltipArrowCva = Record<never, never>;

export const [
  mgnpTooltipArrowVariants,
  provideMgnpTooltipArrowConfig,
  injectMgnpTooltipArrowConfig,
] = createMgnpComponent<MgnpTooltipArrowCva>('tooltip-arrow', {});

@Directive({
  selector: '[mgnpTooltipArrow]',
  providers: [provideTooltipArrowState()],
  hostDirectives: [
    {
      directive: NgpTooltipArrow,
      inputs: ['ngpTooltipArrowPadding:mgnpTooltipArrowPadding'],
      outputs: [],
    },
  ],
  exportAs: 'mgnpTooltipArrow',
})
export class MgnpTooltipArrow {
  readonly state = injectTooltipArrowState();

  constructor() {
    classes(() => mgnpTooltipArrowVariants());
  }
}
