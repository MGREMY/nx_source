import {
  injectMenuTriggerState,
  NgpMenuTrigger,
  provideMenuTriggerState,
} from 'ng-primitives/menu';

import { Directive } from '@angular/core';

@Directive({
  selector: '[mgnpMenuTrigger]',
  providers: [provideMenuTriggerState()],
  hostDirectives: [
    {
      directive: NgpMenuTrigger,
      inputs: [
        'ngpMenuTrigger:mgnpMenuTrigger',
        'ngpMenuTriggerDisabled:mgnpMenuTriggerDisabled',
        'ngpMenuTriggerPlacement:mgnpMenuTriggerPlacement',
        'ngpMenuTriggerOffset:mgnpMenuTriggerOffset',
        'ngpMenuTriggerFlip:mgnpMenuTriggerFlip',
        'ngpMenuTriggerShift:mgnpMenuTriggerShift',
        'ngpMenuTriggerContainer:mgnpMenuTriggerContainer',
        'ngpMenuTriggerScrollBehavior:mgnpMenuTriggerScrollBehavior',
        'ngpMenuTriggerCooldown:mgnpMenuTriggerCooldown',
        'ngpMenuTriggerContext:mgnpMenuTriggerContext',
        'ngpMenuTriggerOpenTriggers:mgnpMenuTriggerOpenTriggers',
        'ngpMenuTriggerShowDelay:mgnpMenuTriggerShowDelay',
        'ngpMenuTriggerHideDelay:mgnpMenuTriggerHideDelay',
      ],
      outputs: [],
    },
  ],
  exportAs: 'mgnpMenuTrigger',
})
export class MgnpMenuTrigger {
  readonly state = injectMenuTriggerState();
}
