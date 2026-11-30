import { MgFormField } from '../mg-form-field/mg-form-field';

import { formControl } from '@mgremy/styles';
import { NgpFormControl } from 'ng-primitives/form-field';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgFormControl]',
  host: {
    'data-mg-slot': 'form-control',
    '[class]': 'classes()',
  },
  hostDirectives: [NgpFormControl],
  exportAs: 'mgFormControl',
})
export class MgFormControl {
  private readonly _formField = inject(MgFormField);

  /** Variant of the formField: the part follows it */
  readonly variant = this._formField.variant;

  protected readonly classes = computed(() => formControl({ variant: this.variant() }));
}
