import { MgNumberField } from '../mg-number-field/mg-number-field';

import { numberFieldInput } from '@mgremy/styles';
import {
  injectNumberFieldInputState,
  NgpNumberFieldInput,
  provideNumberFieldInputState,
} from 'ng-primitives/number-field';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgNumberFieldInput]',
  providers: [provideNumberFieldInputState()],
  host: {
    'data-mg-slot': 'number-field-input',
    '[class]': 'classes()',
  },
  hostDirectives: [
    {
      directive: NgpNumberFieldInput,
      inputs: ['ngpNumberFieldInputAllowWheelScrub:mgNumberFieldInputAllowWheelScrub'],
    },
  ],
  exportAs: 'mgNumberFieldInput',
})
export class MgNumberFieldInput {
  private readonly _numberField = inject(MgNumberField);
  readonly state = injectNumberFieldInputState();

  /** Variant of the numberField: the part follows it */
  readonly variant = this._numberField.variant;

  protected readonly classes = computed(() => numberFieldInput({ variant: this.variant() }));
}
