import {
  injectDialogTriggerState,
  NgpDialogTrigger,
  provideDialogTriggerState,
} from 'ng-primitives/dialog';

import { Directive } from '@angular/core';

@Directive({
  selector: '[mgnpDialogTrigger]',
  providers: [provideDialogTriggerState()],
  hostDirectives: [
    {
      directive: NgpDialogTrigger,
      inputs: [
        'ngpDialogTrigger:mgnpDialogTrigger',
        'ngpDialogTriggerCloseOnEscape:mgnpDialogTriggerCloseOnEscape',
        'ngpDialogTriggerCloseOnOutsideClick:mgnpDialogTriggerCloseOnOutsideClick',
      ],
      outputs: ['ngpDialogTriggerClosed:mgnpDialogTriggerClosed'],
    },
  ],
  exportAs: 'mgnpDialogTrigger',
})
export class MgnpDialogTrigger {
  readonly state = injectDialogTriggerState();
}
