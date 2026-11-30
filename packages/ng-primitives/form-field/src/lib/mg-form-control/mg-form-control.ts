import { MgnpFormField, MgnpFormFieldCva } from '../mgnp-form-field/mgnp-form-field';

import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import { NgpFormControl } from 'ng-primitives/form-field';

import { Directive, inject } from '@angular/core';

export type MgnpFormControlCva = MgnpFormFieldCva;

export const [mgnpFormControlVariants, provideMgnpFormControlConfig, injectMgnpFormControlConfig] =
  createMgnpComponent<MgnpFormControlCva>('form-control', { variant: 'default' });

@Directive({
  selector: '[mgnpFormControl]',
  hostDirectives: [
    {
      directive: NgpFormControl,
      inputs: [],
      outputs: [],
    },
  ],
  exportAs: 'mgnpFormControl',
})
export class MgnpFormControl {
  private readonly _formField = inject(MgnpFormField);

  readonly config = injectMgnpFormControlConfig();

  readonly variant = this._formField.variant;

  constructor() {
    classes(() => mgnpFormControlVariants({ variant: this.variant() }));
  }
}
