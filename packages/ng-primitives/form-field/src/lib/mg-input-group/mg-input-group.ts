import { MgnpFormField, MgnpFormFieldCva } from '../mgnp-form-field/mgnp-form-field';

import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';

import { Directive, inject } from '@angular/core';

export type MgnpInputGroupCva = MgnpFormFieldCva;

export const [mgnpInputGroupVariants, provideMgnpInputGroupConfig, injectMgnpInputGroupConfig] =
  createMgnpComponent<MgnpInputGroupCva>('input-group', { variant: 'default' });

@Directive({
  selector: '[mgnpInputGroup]',
  providers: [],
  hostDirectives: [],
  exportAs: 'mgnpInputGroup',
})
export class MgnpInputGroup {
  private readonly _formField = inject(MgnpFormField);

  readonly config = injectMgnpInputGroupConfig();

  readonly variant = this._formField.variant;

  constructor() {
    classes(() => mgnpInputGroupVariants({ variant: this.variant() }));
  }
}
