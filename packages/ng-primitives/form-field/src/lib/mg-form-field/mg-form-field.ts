import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import {
  injectFormFieldState,
  NgpFormField,
  provideFormFieldState,
} from 'ng-primitives/form-field';

import { Directive, input } from '@angular/core';

export type MgnpFormFieldCva = {
  variant: 'default';
};

export const [mgnpFormFieldVariants, provideMgnpFormFieldConfig, injectMgnpFormFieldConfig] =
  createMgnpComponent<MgnpFormFieldCva>('form-field', { variant: 'default' });

@Directive({
  selector: '[mgnpFormField]',
  providers: [provideFormFieldState()],
  hostDirectives: [
    {
      directive: NgpFormField,
      inputs: [],
      outputs: [],
    },
  ],
  exportAs: 'mgnpFormField',
})
export class MgnpFormField {
  readonly config = injectMgnpFormFieldConfig();
  readonly state = injectFormFieldState();

  readonly variant = input<MgnpFormFieldCva['variant']>(this.config.variant);

  constructor() {
    classes(() => mgnpFormFieldVariants({ variant: this.variant() }));
  }
}
