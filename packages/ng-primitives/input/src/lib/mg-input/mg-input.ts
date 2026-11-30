import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import { injectInputState, NgpInput, provideInputState } from 'ng-primitives/input';

import { Directive, input } from '@angular/core';

export type MgnpInputCva = {
  variant: 'default';
};

export const [mgnpInputVariants, provideMgnpInputConfig, injectMgnpInputConfig] =
  createMgnpComponent<MgnpInputCva>('input', { variant: 'default' });

@Directive({
  selector: '[mgnpInput]',
  providers: [provideInputState()],
  hostDirectives: [
    {
      directive: NgpInput,
      inputs: ['disabled:disabled'],
      outputs: [],
    },
  ],
  exportAs: 'mgnpInput',
})
export class MgnpInput {
  readonly config = injectMgnpInputConfig();
  readonly state = injectInputState();

  readonly variant = input<MgnpInputCva['variant']>(this.config.variant);

  constructor() {
    classes(() => mgnpInputVariants({ variant: this.variant() }));
  }
}
