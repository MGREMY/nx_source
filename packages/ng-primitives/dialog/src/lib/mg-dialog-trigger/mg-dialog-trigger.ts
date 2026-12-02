import {
  injectDialogTriggerState,
  NgpDialogTrigger,
  provideDialogTriggerState,
} from 'ng-primitives/dialog';

import { Directive } from '@angular/core';

@Directive({
  selector: '[mgDialogTrigger]',
  providers: [provideDialogTriggerState()],
  hostDirectives: [
    {
      directive: NgpDialogTrigger,
      inputs: [
        'ngpDialogTrigger:mgDialogTrigger',
        'ngpDialogTriggerCloseOnEscape:mgDialogTriggerCloseOnEscape',
        'ngpDialogTriggerCloseOnOutsideClick:mgDialogTriggerCloseOnOutsideClick',
      ],
      outputs: ['ngpDialogTriggerClosed:mgDialogTriggerClosed'],
    },
  ],
  exportAs: 'mgDialogTrigger',
})
export class MgDialogTrigger {
  readonly state = injectDialogTriggerState();
}
