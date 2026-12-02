import { MgCombobox } from '../mg-combobox/mg-combobox';

import { comboboxOption } from '@mgremy/styles';
import { NgpComboboxOption } from 'ng-primitives/combobox';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgComboboxOption]',
  host: {
    'data-mg-slot': 'combobox-option',
    '[class]': 'classes()',
  },
  hostDirectives: [
    {
      directive: NgpComboboxOption,
      inputs: [
        'ngpComboboxOptionValue:mgComboboxOptionValue',
        'ngpComboboxOptionDisabled:mgComboboxOptionDisabled',
        'ngpComboboxOptionIndex:mgComboboxOptionIndex',
      ],
      outputs: ['ngpComboboxOptionActivated:mgComboboxOptionActivated'],
    },
  ],
  exportAs: 'mgComboboxOption',
})
export class MgComboboxOption {
  private readonly _combobox = inject(MgCombobox);

  /** Variant of the combobox: the part follows it */
  readonly variant = this._combobox.variant;

  protected readonly classes = computed(() => comboboxOption({ variant: this.variant() }));
}
