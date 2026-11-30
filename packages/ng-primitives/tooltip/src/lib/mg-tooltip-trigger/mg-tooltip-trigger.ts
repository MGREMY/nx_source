import {
  injectTooltipTriggerState,
  NgpTooltipTrigger,
  provideTooltipTriggerState,
} from 'ng-primitives/tooltip';

import { Directive } from '@angular/core';

@Directive({
  selector: '[mgnpTooltipTrigger]',
  providers: [provideTooltipTriggerState()],
  hostDirectives: [
    {
      directive: NgpTooltipTrigger,
      inputs: [
        'ngpTooltipTrigger:mgnpTooltipTrigger',
        'ngpTooltipTriggerDisabled:mgnpTooltipTriggerDisabled',
        'ngpTooltipTriggerPlacement:mgnpTooltipTriggerPlacement',
        'ngpTooltipTriggerOffset:mgnpTooltipTriggerOffset',
        'ngpTooltipTriggerShowDelay:mgnpTooltipTriggerShowDelay',
        'ngpTooltipTriggerHideDelay:mgnpTooltipTriggerHideDelay',
        'ngpTooltipTriggerFlip:mgnpTooltipTriggerFlip',
        'ngpTooltipTriggerShift:mgnpTooltipTriggerShift',
        'ngpTooltipTriggerContainer:mgnpTooltipTriggerContainer',
        'ngpTooltipTriggerShowOnOverflow:mgnpTooltipTriggerShowOnOverflow',
        'ngpTooltipTriggerAnchor:mgnpTooltipTriggerAnchor',
        'ngpTooltipTriggerContext:mgnpTooltipTriggerContext',
        'ngpTooltipTriggerUseTextContent:mgnpTooltipTriggerUseTextContent',
        'ngpTooltipTriggerTrackPosition:mgnpTooltipTriggerTrackPosition',
        'ngpTooltipTriggerScrollBehavior:mgnpTooltipTriggerScrollBehavior',
        'ngpTooltipTriggerCooldown:mgnpTooltipTriggerCooldown',
        'ngpTooltipTriggerHoverableContent:mgnpTooltipTriggerHoverableContent',
      ],
      outputs: [],
    },
  ],
  exportAs: 'mgnpTooltipTrigger',
})
export class MgnpTooltipTrigger {
  readonly state = injectTooltipTriggerState();
}
