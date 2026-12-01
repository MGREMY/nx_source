import { MgCombobox } from '../mg-combobox/mg-combobox';

import { comboboxDropdown } from '@mgremy/styles';
import { NgpComboboxDropdown } from 'ng-primitives/combobox';

import { computed, Directive, inject } from '@angular/core';

@Directive({
  selector: '[mgComboboxDropdown]',
  host: {
    'data-mg-slot': 'combobox-dropdown',
    '[class]': 'classes()',
  },
  hostDirectives: [NgpComboboxDropdown],
  exportAs: 'mgComboboxDropdown',
})
export class MgComboboxDropdown {
  private readonly _combobox = inject(MgCombobox);

  /** Variant of the combobox: the part follows it */
  readonly variant = this._combobox.variant;

  protected readonly classes = computed(() => comboboxDropdown({ variant: this.variant() }));
}
