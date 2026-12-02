import { MgNumberField } from '../mg-number-field/mg-number-field';

import { numberFieldDecrement } from '@mgremy/styles';
import {
  injectNumberFieldDecrementState,
  NgpNumberFieldDecrement,
  provideNumberFieldDecrementState,
} from 'ng-primitives/number-field';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgNumberFieldDecrement]',
  providers: [provideNumberFieldDecrementState()],
  host: {
    'data-mg-slot': 'number-field-decrement',
    '[class]': 'classes()',
  },
  hostDirectives: [NgpNumberFieldDecrement],
  exportAs: 'mgNumberFieldDecrement',
})
export class MgNumberFieldDecrement {
  private readonly _numberField = inject(MgNumberField);
  readonly state = injectNumberFieldDecrementState();

  /** Variant of the numberField: the part follows it */
  readonly variant = this._numberField.variant;

  protected readonly classes = computed(() => numberFieldDecrement({ variant: this.variant() }));
}
