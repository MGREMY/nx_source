import {
  injectTooltipTriggerState,
  NgpTooltipTrigger,
  provideTooltipTriggerState,
} from 'ng-primitives/tooltip';

import { Directive } from '@angular/core';

@Directive({
  selector: '[mgTooltipTrigger]',
  providers: [provideTooltipTriggerState()],
  hostDirectives: [
    {
      directive: NgpTooltipTrigger,
      inputs: [
        'ngpTooltipTrigger:mgTooltipTrigger',
        'ngpTooltipTriggerDisabled:mgTooltipTriggerDisabled',
        'ngpTooltipTriggerPlacement:mgTooltipTriggerPlacement',
        'ngpTooltipTriggerOffset:mgTooltipTriggerOffset',
        'ngpTooltipTriggerShowDelay:mgTooltipTriggerShowDelay',
        'ngpTooltipTriggerHideDelay:mgTooltipTriggerHideDelay',
        'ngpTooltipTriggerFlip:mgTooltipTriggerFlip',
        'ngpTooltipTriggerShift:mgTooltipTriggerShift',
        'ngpTooltipTriggerContainer:mgTooltipTriggerContainer',
        'ngpTooltipTriggerShowOnOverflow:mgTooltipTriggerShowOnOverflow',
        'ngpTooltipTriggerAnchor:mgTooltipTriggerAnchor',
        'ngpTooltipTriggerContext:mgTooltipTriggerContext',
        'ngpTooltipTriggerUseTextContent:mgTooltipTriggerUseTextContent',
        'ngpTooltipTriggerTrackPosition:mgTooltipTriggerTrackPosition',
        'ngpTooltipTriggerScrollBehavior:mgTooltipTriggerScrollBehavior',
        'ngpTooltipTriggerCooldown:mgTooltipTriggerCooldown',
        'ngpTooltipTriggerHoverableContent:mgTooltipTriggerHoverableContent',
      ],
    },
  ],
  exportAs: 'mgTooltipTrigger',
})
export class MgTooltipTrigger {
  readonly state = injectTooltipTriggerState();
}
