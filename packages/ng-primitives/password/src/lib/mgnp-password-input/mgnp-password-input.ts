import { Directive } from '@angular/core';
import {
  injectPasswordInputState,
  NgpPasswordInput,
  providePasswordInputState,
} from 'ng-primitives/password';

@Directive({
  selector: '[mgnpPasswordInput]',
  providers: [providePasswordInputState()],
  hostDirectives: [
    {
      directive: NgpPasswordInput,
      inputs: [
        'disabled:disabled',
        'ngpPasswordInputIgnorePasswordManagers:mgnpPasswordInputIgnorePasswordManagers',
      ],
    },
  ],
  exportAs: 'mgnpPasswordInput',
})
export class MgnpPasswordInput {
  readonly state = injectPasswordInputState();
}
