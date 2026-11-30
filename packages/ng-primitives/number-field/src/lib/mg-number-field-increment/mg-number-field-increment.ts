import { MgNumberField } from '../mg-number-field/mg-number-field';

import { numberFieldIncrement } from '@mgremy/styles';
import {
  injectNumberFieldIncrementState,
  NgpNumberFieldIncrement,
  provideNumberFieldIncrementState,
} from 'ng-primitives/number-field';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgNumberFieldIncrement]',
  providers: [provideNumberFieldIncrementState()],
  host: {
    'data-mg-slot': 'number-field-increment',
    '[class]': 'classes()',
  },
  hostDirectives: [NgpNumberFieldIncrement],
  exportAs: 'mgNumberFieldIncrement',
})
export class MgNumberFieldIncrement {
  private readonly _numberField = inject(MgNumberField);
  readonly state = injectNumberFieldIncrementState();

  /** Variant of the numberField: the part follows it */
  readonly variant = this._numberField.variant;

  protected readonly classes = computed(() => numberFieldIncrement({ variant: this.variant() }));
}
