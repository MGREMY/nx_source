import {
  injectPasswordInputState,
  NgpPasswordInput,
  providePasswordInputState,
} from 'ng-primitives/password';

import { Directive } from '@angular/core';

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
