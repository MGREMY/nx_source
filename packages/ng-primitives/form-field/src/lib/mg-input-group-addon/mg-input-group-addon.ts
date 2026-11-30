import { MgnpFormField, MgnpFormFieldCva } from '../mgnp-form-field/mgnp-form-field';

import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';

import { Directive, inject } from '@angular/core';

export type MgnpInputGroupAddonCva = MgnpFormFieldCva;

export const [
  mgnpInputGroupAddonVariants,
  provideMgnpInputGroupAddonConfig,
  injectMgnpInputGroupAddonConfig,
] = createMgnpComponent<MgnpInputGroupAddonCva>('input-group-addon', { variant: 'default' });

@Directive({
  selector: '[mgnpInputGroupAddon]',
  providers: [],
  hostDirectives: [],
  exportAs: 'mgnpInputGroupAddon',
})
export class MgnpInputGroupAddon {
  private readonly _formField = inject(MgnpFormField);

  readonly config = injectMgnpInputGroupAddonConfig();

  readonly variant = this._formField.variant;

  constructor() {
    classes(() => mgnpInputGroupAddonVariants({ variant: this.variant() }));
  }
}
