import { password } from '@mgremy/styles';
import { injectPasswordState, NgpPassword, providePasswordState } from 'ng-primitives/password';

import { computed, Directive } from '@angular/core';

@Directive({
  selector: '[mgPassword]',
  providers: [providePasswordState()],
  host: {
    'data-mg-slot': 'password',
    '[class]': 'classes()',
  },
  hostDirectives: [
    {
      directive: NgpPassword,
      inputs: [
        'ngpPasswordVisible:mgPasswordVisible',
        'ngpPasswordDefaultVisible:mgPasswordDefaultVisible',
      ],
      outputs: ['ngpPasswordVisibleChange:mgPasswordVisibleChange'],
    },
  ],
  exportAs: 'mgPassword',
})
export class MgPassword {
  readonly state = injectPasswordState();

  protected readonly classes = computed(() => password());
}
