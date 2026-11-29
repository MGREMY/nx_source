import { MgnpFormField, MgnpFormFieldCva } from '../mgnp-form-field/mgnp-form-field';

import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import { injectErrorState, NgpError, provideErrorState } from 'ng-primitives/form-field';

import { Directive, inject } from '@angular/core';

export type MgnpErrorCva = MgnpFormFieldCva;

export const [mgnpErrorVariants, provideMgnpErrorConfig, injectMgnpErrorConfig] =
  createMgnpComponent<MgnpErrorCva>('error', { variant: 'default' });

@Directive({
  selector: '[mgnpError]',
  providers: [provideErrorState()],
  hostDirectives: [
    {
      directive: NgpError,
      inputs: ['ngpErrorValidator:mgnpErrorValidator'],
      outputs: [],
    },
  ],
  exportAs: 'mgnpError',
})
export class MgnpError {
  private readonly _formField = inject(MgnpFormField);

  readonly config = injectMgnpErrorConfig();
  readonly state = injectErrorState();

  readonly variant = this._formField.variant;

  constructor() {
    classes(() => mgnpErrorVariants({ variant: this.variant() }));
  }
}
