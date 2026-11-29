import { MgnpNumberField, MgnpNumberFieldCva } from '../mgnp-number-field/mgnp-number-field';

import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import {
  injectNumberFieldInputState,
  NgpNumberFieldInput,
  provideNumberFieldInputState,
} from 'ng-primitives/number-field';

import { Directive, inject } from '@angular/core';

export type MgnpNumberFieldInputCva = MgnpNumberFieldCva;

export const [
  mgnpNumberFieldInputVariants,
  provideMgnpNumberFieldInputConfig,
  injectMgnpNumberFieldInputConfig,
] = createMgnpComponent<MgnpNumberFieldInputCva>('number-field-input', { variant: 'default' });

@Directive({
  selector: '[mgnpNumberFieldInput]',
  providers: [provideNumberFieldInputState()],
  hostDirectives: [
    {
      directive: NgpNumberFieldInput,
      inputs: ['ngpNumberFieldInputAllowWheelScrub:mgnpNumberFieldInputAllowWheelScrub'],
      outputs: [],
    },
  ],
  exportAs: 'mgnpNumberFieldInput',
})
export class MgnpNumberFieldInput {
  private readonly _numberField = inject(MgnpNumberField);

  readonly config = injectMgnpNumberFieldInputConfig();
  readonly state = injectNumberFieldInputState();

  readonly variant = this._numberField.variant;

  constructor() {
    classes(() => mgnpNumberFieldInputVariants({ variant: this.variant() }));
  }
}
