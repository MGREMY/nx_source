import { MgnpCombobox, MgnpComboboxCva } from '../mgnp-combobox/mgnp-combobox';

import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import { NgpComboboxButton } from 'ng-primitives/combobox';

import { Directive, inject } from '@angular/core';

export type MgnpComboboxButtonCva = MgnpComboboxCva;

export const [
  mgnpComboboxButtonVariants,
  provideMgnpComboboxButtonConfig,
  injectMgnpComboboxButtonConfig,
] = createMgnpComponent<MgnpComboboxButtonCva>('combobox-button', {
  variant: 'default',
});

@Directive({
  selector: '[mgnpComboboxButton]',
  providers: [],
  hostDirectives: [
    {
      directive: NgpComboboxButton,
      inputs: [],
      outputs: [],
    },
  ],
  exportAs: 'mgnpComboboxButton',
})
export class MgnpComboboxButton {
  private readonly _combobox = inject(MgnpCombobox);

  readonly config = injectMgnpComboboxButtonConfig();

  readonly variant = this._combobox.variant;

  constructor() {
    classes(() => mgnpComboboxButtonVariants({ variant: this.variant() }));
  }
}
