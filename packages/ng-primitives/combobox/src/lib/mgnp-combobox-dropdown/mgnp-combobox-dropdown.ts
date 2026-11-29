import { MgnpCombobox, MgnpComboboxCva } from '../mgnp-combobox/mgnp-combobox';

import { createMgnpComponent } from '@mgremy/ng-primitives';
import { classes } from '@mgremy/ng-primitives/utils';
import { NgpComboboxDropdown } from 'ng-primitives/combobox';

import { Directive, inject } from '@angular/core';

export type MgnpComboboxDropdownCva = MgnpComboboxCva;

export const [
  mgnpComboboxDropdownVariants,
  provideMgnpComboboxDropdownConfig,
  injectMgnpComboboxDropdownConfig,
] = createMgnpComponent<MgnpComboboxDropdownCva>('combobox-dropdown', {
  variant: 'default',
});

@Directive({
  selector: '[mgnpComboboxDropdown]',
  hostDirectives: [
    {
      directive: NgpComboboxDropdown,
      inputs: [],
      outputs: [],
    },
  ],
  exportAs: 'mgnpComboboxDropdown',
})
export class MgnpComboboxDropdown {
  private readonly _combobox = inject(MgnpCombobox);

  readonly config = injectMgnpComboboxDropdownConfig();

  readonly variant = this._combobox.variant;

  constructor() {
    classes(() => mgnpComboboxDropdownVariants({ variant: this.variant() }));
  }
}
