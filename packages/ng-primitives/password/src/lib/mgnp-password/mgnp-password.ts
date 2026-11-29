import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import { injectPasswordState, NgpPassword, providePasswordState } from 'ng-primitives/password';

import { Directive } from '@angular/core';

export type MgnpPasswordCva = Record<never, never>;

export const [mgnpPasswordVariants, provideMgnpPasswordConfig, injectMgnpPasswordConfig] =
  createMgnpComponent<MgnpPasswordCva>('password', {});

@Directive({
  selector: '[mgnpPassword]',
  providers: [providePasswordState()],
  hostDirectives: [
    {
      directive: NgpPassword,
      inputs: [
        'ngpPasswordVisible:mgnpPasswordVisible',
        'ngpPasswordDefaultVisible:mgnpPasswordDefaultVisible',
      ],
      outputs: ['ngpPasswordVisibleChange:mgnpPasswordVisibleChange'],
    },
  ],
  exportAs: 'mgnpPassword',
})
export class MgnpPassword {
  readonly state = injectPasswordState();

  constructor() {
    classes(() => mgnpPasswordVariants());
  }
}
