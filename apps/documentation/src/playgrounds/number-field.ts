import {
  MgNumberField,
  MgNumberFieldConfig,
  MgNumberFieldDecrement,
  MgNumberFieldIncrement,
  MgNumberFieldInput,
} from '@mgremy/ng-primitives/number-field';

import { Component, input } from '@angular/core';

/** Directive whose inputs the playground controls drive */
export const directive = 'MgNumberField';

@Component({
  imports: [MgNumberField, MgNumberFieldInput, MgNumberFieldIncrement, MgNumberFieldDecrement],
  template: `
    <div mgNumberField [variant]="variant()">
      <button mgNumberFieldDecrement>-</button>
      <input mgNumberFieldInput />
      <button mgNumberFieldIncrement>+</button>
    </div>
  `,
})
export default class NumberField {
  readonly variant = input<MgNumberFieldConfig['variant']>('default');
}
