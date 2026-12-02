import {
  injectPasswordInputState,
  NgpPasswordInput,
  providePasswordInputState,
} from 'ng-primitives/password';

import { Directive } from '@angular/core';

@Directive({
  selector: '[mgPasswordInput]',
  providers: [providePasswordInputState()],
  hostDirectives: [
    {
      directive: NgpPasswordInput,
      inputs: [
        'disabled:disabled',
        'ngpPasswordInputIgnorePasswordManagers:mgPasswordInputIgnorePasswordManagers',
      ],
    },
  ],
  exportAs: 'mgPasswordInput',
})
export class MgPasswordInput {
  readonly state = injectPasswordInputState();
}
