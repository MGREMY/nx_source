import { MgnpNumberField, MgnpNumberFieldCva } from '../mgnp-number-field/mgnp-number-field';

import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import {
  injectNumberFieldIncrementState,
  NgpNumberFieldIncrement,
  provideNumberFieldIncrementState,
} from 'ng-primitives/number-field';

import { Directive, inject } from '@angular/core';

export type MgnpNumberFieldIncrementCva = MgnpNumberFieldCva;

export const [
  mgnpNumberFieldIncrementVariants,
  provideMgnpNumberFieldIncrementConfig,
  injectMgnpNumberFieldIncrementConfig,
] = createMgnpComponent<MgnpNumberFieldIncrementCva>('number-field-increment', {
  variant: 'default',
});

@Directive({
  selector: '[mgnpNumberFieldIncrement]',
  providers: [provideNumberFieldIncrementState()],
  hostDirectives: [
    {
      directive: NgpNumberFieldIncrement,
      inputs: [],
      outputs: [],
    },
  ],
  exportAs: 'mgnpNumberFieldIncrement',
})
export class MgnpNumberFieldIncrement {
  private readonly _numberField = inject(MgnpNumberField);

  readonly config = injectMgnpNumberFieldIncrementConfig();
  readonly state = injectNumberFieldIncrementState();

  readonly variant = this._numberField.variant;

  constructor() {
    classes(() => mgnpNumberFieldIncrementVariants({ variant: this.variant() }));
  }
}
