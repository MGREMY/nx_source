import { MgnpFormField, MgnpFormFieldCva } from '../mgnp-form-field/mgnp-form-field';

import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import { injectLabelState, NgpLabel, provideLabelState } from 'ng-primitives/form-field';

import { Directive, inject } from '@angular/core';

export type MgnpLabelCva = MgnpFormFieldCva;

export const [mgnpLabelVariants, provideMgnpLabelConfig, injectMgnpLabelConfig] =
  createMgnpComponent<MgnpLabelCva>('label', { variant: 'default' });

@Directive({
  selector: '[mgnpLabel]',
  providers: [provideLabelState()],
  hostDirectives: [
    {
      directive: NgpLabel,
      inputs: [],
      outputs: [],
    },
  ],
  exportAs: 'mgnpLabel',
})
export class MgnpLabel {
  private readonly _formField = inject(MgnpFormField);

  readonly config = injectMgnpLabelConfig();
  readonly state = injectLabelState();

  readonly variant = this._formField.variant;

  constructor() {
    classes(() => mgnpLabelVariants({ variant: this.variant() }));
  }
}
