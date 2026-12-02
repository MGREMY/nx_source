import { MgCombobox } from '../mg-combobox/mg-combobox';

import { comboboxInput } from '@mgremy/styles';
import { NgpComboboxInput } from 'ng-primitives/combobox';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgComboboxInput]',
  host: {
    'data-mg-slot': 'combobox-input',
    '[class]': 'classes()',
  },
  hostDirectives: [NgpComboboxInput],
  exportAs: 'mgComboboxInput',
})
export class MgComboboxInput {
  private readonly _combobox = inject(MgCombobox);

  /** Variant of the combobox: the part follows it */
  readonly variant = this._combobox.variant;

  protected readonly classes = computed(() => comboboxInput({ variant: this.variant() }));
}
