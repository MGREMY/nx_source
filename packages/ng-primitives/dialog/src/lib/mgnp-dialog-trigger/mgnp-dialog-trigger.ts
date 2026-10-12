import { Directive } from '@angular/core';
import {
  injectDialogTriggerState,
  NgpDialogTrigger,
  provideDialogTriggerState,
} from 'ng-primitives/dialog';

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
  public readonly state = injectDialogTriggerState();
}
