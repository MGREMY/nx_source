import {
  injectPopoverTriggerState,
  NgpPopoverTrigger,
  providePopoverTriggerState,
} from 'ng-primitives/popover';

import { Directive } from '@angular/core';

@Directive({
  selector: '[mgPopoverTrigger]',
  providers: [providePopoverTriggerState()],
  hostDirectives: [
    {
      directive: NgpPopoverTrigger,
      inputs: [
        'ngpPopoverTrigger:mgPopoverTrigger',
        'ngpPopoverTriggerDisabled:mgPopoverTriggerDisabled',
        'ngpPopoverTriggerPlacement:mgPopoverTriggerPlacement',
        'ngpPopoverTriggerOffset:mgPopoverTriggerOffset',
        'ngpPopoverTriggerShowDelay:mgPopoverTriggerShowDelay',
        'ngpPopoverTriggerHideDelay:mgPopoverTriggerHideDelay',
        'ngpPopoverTriggerFlip:mgPopoverTriggerFlip',
        'ngpPopoverTriggerShift:mgPopoverTriggerShift',
        'ngpPopoverTriggerContainer:mgPopoverTriggerContainer',
        'ngpPopoverTriggerCloseOnOutsideClick:mgPopoverTriggerCloseOnOutsideClick',
        'ngpPopoverTriggerCloseOnEscape:mgPopoverTriggerCloseOnEscape',
        'ngpPopoverTriggerScrollBehavior:mgPopoverTriggerScrollBehavior',
        'ngpPopoverTriggerContext:mgPopoverTriggerContext',
        'ngpPopoverTriggerAnchor:mgPopoverTriggerAnchor',
        'ngpPopoverTriggerTrackPosition:mgPopoverTriggerTrackPosition',
        'ngpPopoverTriggerCooldown:mgPopoverTriggerCooldown',
      ],
      outputs: ['ngpPopoverTriggerOpenChange:mgPopoverTriggerOpenChange'],
    },
  ],
  exportAs: 'mgPopoverTrigger',
})
export class MgPopoverTrigger {
  readonly state = injectPopoverTriggerState();
}
