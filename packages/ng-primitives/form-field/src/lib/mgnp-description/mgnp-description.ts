import { MgnpFormField, MgnpFormFieldCva } from '../mgnp-form-field/mgnp-form-field';

import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import {
  injectDescriptionState,
  NgpDescription,
  provideDescriptionState,
} from 'ng-primitives/form-field';

import { Directive, inject } from '@angular/core';

export type MgnpDescriptionCva = MgnpFormFieldCva;

export const [mgnpDescriptionVariants, provideMgnpDescriptionConfig, injectMgnpDescriptionConfig] =
  createMgnpComponent<MgnpDescriptionCva>('description', { variant: 'default' });

@Directive({
  selector: '[mgnpDescription]',
  providers: [provideDescriptionState()],
  hostDirectives: [
    {
      directive: NgpDescription,
      inputs: [],
      outputs: [],
    },
  ],
  exportAs: 'mgnpDescription',
})
export class MgnpDescription {
  private readonly _formField = inject(MgnpFormField);

  readonly config = injectMgnpDescriptionConfig();
  readonly state = injectDescriptionState();

  readonly variant = this._formField.variant;

  constructor() {
    classes(() => mgnpDescriptionVariants({ variant: this.variant() }));
  }
}
