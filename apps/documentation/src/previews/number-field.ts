import {
  MgNumberField,
  MgNumberFieldConfig,
  MgNumberFieldDecrement,
  MgNumberFieldIncrement,
  MgNumberFieldInput,
} from '@mgremy/ng-primitives/number-field';

import { Component } from '@angular/core';

@Component({
  imports: [MgNumberField, MgNumberFieldInput, MgNumberFieldIncrement, MgNumberFieldDecrement],
  template: `
    <div class="flex flex-col gap-2 w-full items-center justify-center">
      @for (variant of _variants; track $index) {
        <span>{{ variant }}</span>
        <div mgNumberField [variant]="variant">
          <button mgNumberFieldDecrement>-</button>
          <input mgNumberFieldInput />
          <button mgNumberFieldIncrement>+</button>
        </div>
      }
    </div>
  `,
})
export default class NumberField {
  readonly _variants = [
    'default',
    'primary',
    'accent',
    'info',
    'success',
    'warning',
    'danger',
  ] as MgNumberFieldConfig['variant'][];
}
