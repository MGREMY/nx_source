import { MgnpNumberField, MgnpNumberFieldCva } from '../mgnp-number-field/mgnp-number-field';

import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import {
  injectNumberFieldDecrementState,
  NgpNumberFieldDecrement,
  provideNumberFieldDecrementState,
} from 'ng-primitives/number-field';

import { Directive, inject } from '@angular/core';

export type MgnpNumberFieldDecrementCva = MgnpNumberFieldCva;

export const [
  mgnpNumberFieldDecrementVariants,
  provideMgnpNumberFieldDecrementConfig,
  injectMgnpNumberFieldDecrementConfig,
] = createMgnpComponent<MgnpNumberFieldDecrementCva>('number-field-decrement', {
  variant: 'default',
});

@Directive({
  selector: '[mgnpNumberFieldDecrement]',
  providers: [provideNumberFieldDecrementState()],
  hostDirectives: [
    {
      directive: NgpNumberFieldDecrement,
      inputs: [],
      outputs: [],
    },
  ],
  exportAs: 'mgnpNumberFieldDecrement',
})
export class MgnpNumberFieldDecrement {
  private readonly _numberField = inject(MgnpNumberField);

  readonly config = injectMgnpNumberFieldDecrementConfig();
  readonly state = injectNumberFieldDecrementState();

  readonly variant = this._numberField.variant;

  constructor() {
    classes(() => mgnpNumberFieldDecrementVariants({ variant: this.variant() }));
  }
}
