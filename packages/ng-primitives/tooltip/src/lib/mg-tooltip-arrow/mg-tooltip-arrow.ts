import { tooltipArrow } from '@mgremy/styles';
import {
  injectTooltipArrowState,
  NgpTooltipArrow,
  provideTooltipArrowState,
} from 'ng-primitives/tooltip';

import { computed, Directive } from '@angular/core';

@Directive({
  selector: '[mgTooltipArrow]',
  providers: [provideTooltipArrowState()],
  host: {
    'data-mg-slot': 'tooltip-arrow',
    '[class]': 'classes()',
  },
  hostDirectives: [
    {
      directive: NgpTooltipArrow,
      inputs: ['ngpTooltipArrowPadding:mgTooltipArrowPadding'],
    },
  ],
  exportAs: 'mgTooltipArrow',
})
export class MgTooltipArrow {
  readonly state = injectTooltipArrowState();

  protected readonly classes = computed(() => tooltipArrow());
}
